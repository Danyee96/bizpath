<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BalancedScorecard;
use App\Models\BscObjective;
use App\Models\User;
use App\Services\BscWorkflowNotifier;
use App\Services\UserDataScopeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

/**
 * Objectives — same SAIP-style approval cycle as balanced_scorecards (draft → pending → approved | rejected).
 */
class BscObjectiveController extends Controller
{
    /**
     * GET /api/bsc-objectives?balanced_scorecard_id=1&perspective=Financial
     */
    public function index(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'view scorecards')) {
                return $deny;
            }

            $query = BscObjective::query()->with([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);

            /** @var User|null $user */
            $user = Auth::user();
            $scope = app(UserDataScopeService::class)->accessibleBalancedScorecardIds($user);

            if ($request->filled('balanced_scorecard_id')) {
                $bid = (int) $request->balanced_scorecard_id;
                if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                    return $deny;
                }
                $query->where('balanced_scorecard_id', $bid);
            } elseif (is_array($scope)) {
                $query->whereIn('balanced_scorecard_id', $scope);
            }

            if ($request->filled('perspective')) {
                $query->where('perspective', $request->perspective);
            }

            $objectives = $query->orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'data'    => $objectives->map(fn ($o) => $this->format($o))->values(),
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * POST /api/bsc-objectives
     *
     * Body may include as_draft (boolean). Mirrors balanced-scorecards store semantics.
     */
    public function store(Request $request, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if ($deny = $this->denyUnlessCanAny($user, ['create scorecards', 'edit scorecards'])) {
                return $deny;
            }

            $validated = $request->validate([
                'balanced_scorecard_id' => ['required', 'integer', Rule::exists('balanced_scorecards', 'id')],
                'name'                  => 'required|string|max:255',
                'description'           => 'nullable|string',
                'perspective'           => ['required', 'string', Rule::in([
                    'Financial', 'Customers', 'Internal Processes', 'Learning & Growth',
                ])],
                'parent_objective_id'   => ['nullable', 'integer', Rule::exists('bsc_objectives', 'id')],
                'as_draft'              => 'sometimes|boolean',
            ]);

            $bsc = BalancedScorecard::findOrFail($validated['balanced_scorecard_id']);

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bsc->id)) {
                return $deny;
            }

            if ($bsc->status !== 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'This Balanced Scorecard must be approved before adding objectives.',
                ], 422);
            }

            $validated['parent_objective_id'] = $this->resolveParentObjectiveId($bsc, $validated['perspective'], $validated['parent_objective_id'] ?? null);

            $validated['created_by'] = $user->id;
            unset($validated['as_draft']);

            $asDraft = $request->boolean('as_draft');

            if ($asDraft) {
                $validated['status'] = 'draft';
                $validated['submitted_at'] = null;
                $validated['submitted_by'] = null;
                $validated['approved_at'] = null;
                $validated['approved_by'] = null;
                $validated['rejected_at'] = null;
                $validated['rejected_by'] = null;
                $validated['rejection_reason'] = null;
                $validated['approval_comment'] = null;
            } elseif ($user->can('approve scorecards')) {
                $now = now();
                $validated['status'] = 'approved';
                $validated['submitted_at'] = $now;
                $validated['submitted_by'] = $user->id;
                $validated['approved_at'] = $now;
                $validated['approved_by'] = $user->id;
                $validated['rejected_at'] = null;
                $validated['rejected_by'] = null;
                $validated['rejection_reason'] = null;
                $validated['approval_comment'] = null;
            } else {
                $validated['status'] = 'pending';
                $validated['submitted_at'] = now();
                $validated['submitted_by'] = $user->id;
                $validated['approved_at'] = null;
                $validated['approved_by'] = null;
                $validated['rejected_at'] = null;
                $validated['rejected_by'] = null;
                $validated['rejection_reason'] = null;
                $validated['approval_comment'] = null;
            }

            $objective = BscObjective::create($validated);

            $objective->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            if (($objective->status ?? '') !== 'draft') {
                $notifier->objectiveCreated($objective, $user);
            }

            return response()->json([
                'success' => true,
                'data'    => $this->format($objective),
                'message' => 'Objective created successfully',
            ], 201);
        } catch (ValidationException $e) {
            return response()->json(['success' => false, 'message' => 'Validation failed', 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * GET /api/bsc-objectives/{id}
     */
    public function show(Request $request, BscObjective $bscObjective): JsonResponse
    {
        if ($deny = $this->denyUnlessCan(Auth::user(), 'view scorecards')) {
            return $deny;
        }

        if ($deny = $this->denyUnlessScorecardAccessible(Auth::user(), (int) $bscObjective->balanced_scorecard_id)) {
            return $deny;
        }

        $bscObjective->load([
            'creator:id,first_name,last_name',
            'submitter:id,first_name,last_name',
            'approver:id,first_name,last_name',
            'rejector:id,first_name,last_name',
        ]);

        return response()->json([
            'success' => true,
            'data'    => $this->format($bscObjective),
        ]);
    }

    /**
     * PUT /api/bsc-objectives/{id}
     */
    public function update(Request $request, BscObjective $bscObjective, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bscObjective->balanced_scorecard_id)) {
                return $deny;
            }

            if (! $user || ! $this->canEditObjective($user, $bscObjective)) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to edit this objective.',
                ], 403);
            }

            $validated = $request->validate([
                'name'                => 'sometimes|required|string|max:255',
                'description'         => 'nullable|string',
                'perspective'         => ['sometimes', 'required', 'string', Rule::in([
                    'Financial', 'Customers', 'Internal Processes', 'Learning & Growth',
                ])],
                'parent_objective_id' => ['nullable', 'integer', Rule::exists('bsc_objectives', 'id')],
            ]);

            $bsc = $bscObjective->balancedScorecard;

            $perspective = $validated['perspective'] ?? $bscObjective->perspective;

            $incomingParent = array_key_exists('parent_objective_id', $validated)
                ? $validated['parent_objective_id']
                : $bscObjective->parent_objective_id;

            $validated['parent_objective_id'] = $this->resolveParentObjectiveId($bsc, $perspective, $incomingParent);

            $bscObjective->update($validated);

            $fresh = $bscObjective->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            $notifier->objectiveUpdated($fresh, $user);

            return response()->json([
                'success' => true,
                'data'    => $this->format($fresh),
                'message' => 'Objective updated successfully',
            ]);
        } catch (ValidationException $e) {
            return response()->json(['success' => false, 'message' => 'Validation failed', 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * DELETE /api/bsc-objectives/{id}
     */
    public function destroy(BscObjective $bscObjective, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bscObjective->balanced_scorecard_id)) {
                return $deny;
            }

            $objStatus = $bscObjective->status ?? '';
            if (in_array($objStatus, ['approved', 'pending'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Objectives awaiting approval or already approved cannot be deleted.',
                ], 422);
            }

            if ($user->can('edit scorecards')) {
                // non-approved only (handled above)
            } elseif ((int) $bscObjective->created_by !== (int) $user->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to delete this objective.',
                ], 403);
            }

            $snapshot = ['name' => $bscObjective->name, 'created_by' => $bscObjective->created_by];

            $bscObjective->delete();

            $notifier->objectiveDeleted($snapshot, $user);

            return response()->json(['success' => true, 'message' => 'Objective deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * POST /api/bsc-objectives/{id}/submit
     */
    public function submit(BscObjective $bscObjective, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $this->canSubmitObjective($user, $bscObjective)) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to submit this objective.',
                ], 403);
            }

            if (! in_array($bscObjective->status, ['draft', 'rejected'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Only draft or rejected objectives can be submitted for approval.',
                ], 422);
            }

            if ($user->can('approve scorecards')) {
                $now = now();
                $bscObjective->update([
                    'status' => 'approved',
                    'submitted_at' => $now,
                    'submitted_by' => $user->id,
                    'approved_at' => $now,
                    'approved_by' => $user->id,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                ]);
                $message = 'Objective approved automatically';
            } else {
                $bscObjective->update([
                    'status' => 'pending',
                    'submitted_at' => now(),
                    'submitted_by' => $user->id,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                ]);
                $message = 'Objective submitted for approval';
            }

            $fresh = $bscObjective->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);

            if ($user->can('approve scorecards')) {
                $notifier->objectiveAutoApproved($fresh, $user);
            } else {
                $notifier->objectiveSubmitted($fresh, $user);
            }

            return response()->json([
                'success' => true,
                'message' => $message,
                'data' => $this->format($fresh),
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * POST /api/bsc-objectives/{id}/approve
     */
    public function approve(Request $request, BscObjective $bscObjective, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to approve objectives.',
                ], 403);
            }

            if ($bscObjective->status === 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'This objective is already approved.',
                ], 422);
            }

            if ($bscObjective->status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending objectives can be approved.',
                ], 422);
            }

            $validated = $request->validate([
                'approval_comment' => 'nullable|string|max:2000',
            ]);

            $bscObjective->update([
                'status' => 'approved',
                'approved_at' => now(),
                'approved_by' => $user->id,
                'approval_comment' => $validated['approval_comment'] ?? null,
                'rejected_at' => null,
                'rejected_by' => null,
                'rejection_reason' => null,
            ]);

            $fresh = $bscObjective->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            $notifier->objectiveApproved($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Objective approved successfully',
                'data' => $this->format($fresh),
            ]);
        } catch (ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * POST /api/bsc-objectives/{id}/reject
     */
    public function reject(Request $request, BscObjective $bscObjective, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to reject objectives.',
                ], 403);
            }

            $validated = $request->validate([
                'rejection_reason' => 'required|string|max:2000',
            ]);

            if ($bscObjective->status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending objectives can be rejected.',
                ], 422);
            }

            $bscObjective->update([
                'status' => 'rejected',
                'rejected_at' => now(),
                'rejected_by' => $user->id,
                'rejection_reason' => $validated['rejection_reason'],
                'approved_at' => null,
                'approved_by' => null,
                'approval_comment' => null,
            ]);

            $fresh = $bscObjective->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            $notifier->objectiveRejected($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Objective rejected',
                'data' => $this->format($fresh),
            ]);
        } catch (ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Level 1: parent objective must be null.
     * Level 2 / 3: required — must belong to immediate parent scorecard unit and match perspective.
     * Parent objective must already be approved.
     *
     * @return int|null
     */
    private function resolveParentObjectiveId(BalancedScorecard $bsc, string $perspective, ?int $parentObjectiveId): ?int
    {
        if ((int) $bsc->level === 1) {
            return null;
        }

        if (! $bsc->parent_id) {
            throw ValidationException::withMessages([
                'balanced_scorecard_id' => ['This scorecard unit has no parent; objectives cannot cascade.'],
            ]);
        }

        if ($parentObjectiveId === null || $parentObjectiveId === 0) {
            throw ValidationException::withMessages([
                'parent_objective_id' => ['A parent objective is required for this unit level.'],
            ]);
        }

        $parent = BscObjective::findOrFail($parentObjectiveId);

        if ($parent->status !== 'approved') {
            throw ValidationException::withMessages([
                'parent_objective_id' => ['The parent objective must be approved before cascading.'],
            ]);
        }

        if ((int) $parent->balanced_scorecard_id !== (int) $bsc->parent_id) {
            throw ValidationException::withMessages([
                'parent_objective_id' => ['The parent objective must belong to the immediate parent scorecard unit.'],
            ]);
        }

        if ($parent->perspective !== $perspective) {
            throw ValidationException::withMessages([
                'perspective' => ['Perspective must match the selected parent objective.'],
            ]);
        }

        return (int) $parentObjectiveId;
    }

    private function canEditObjective(User $user, BscObjective $o): bool
    {
        $status = $o->status ?? '';

        // Locked while awaiting approval or after approval — editable again only when rejected or draft.
        if (in_array($status, ['pending', 'approved'], true)) {
            return false;
        }

        if (! in_array($status, ['draft', 'rejected'], true)) {
            return false;
        }

        if ($user->can('edit scorecards')) {
            return true;
        }

        return (int) $o->created_by === (int) $user->id;
    }

    private function canSubmitObjective(User $user, BscObjective $o): bool
    {
        if ($user->can('edit scorecards')) {
            return true;
        }

        return (int) $o->created_by === (int) $user->id;
    }

    private function format(BscObjective $o): array
    {
        $payload = [
            'id'                     => $o->id,
            'balanced_scorecard_id'  => $o->balanced_scorecard_id,
            'parent_objective_id'    => $o->parent_objective_id,
            'name'                   => $o->name,
            'description'            => $o->description,
            'perspective'            => $o->perspective,
            'created_by'             => $o->created_by,
            'status'                 => $o->status ?? 'approved',
            'submitted_at'           => optional($o->submitted_at)->toIso8601String(),
            'submitted_by'           => $o->submitted_by,
            'approved_at'            => optional($o->approved_at)->toIso8601String(),
            'approved_by'            => $o->approved_by,
            'rejected_at'            => optional($o->rejected_at)->toIso8601String(),
            'rejected_by'            => $o->rejected_by,
            'rejection_reason'       => $o->rejection_reason,
            'approval_comment'       => $o->approval_comment,
            'created_at'             => optional($o->created_at)->toIso8601String(),
            'updated_at'             => optional($o->updated_at)->toIso8601String(),
        ];

        if ($o->relationLoaded('creator') && $o->creator) {
            $payload['creator_name'] = trim(($o->creator->first_name ?? '').' '.($o->creator->last_name ?? '')) ?: null;
        }
        if ($o->relationLoaded('submitter') && $o->submitter) {
            $payload['submitter_name'] = trim(($o->submitter->first_name ?? '').' '.($o->submitter->last_name ?? '')) ?: null;
        }
        if ($o->relationLoaded('approver') && $o->approver) {
            $payload['approver_name'] = trim(($o->approver->first_name ?? '').' '.($o->approver->last_name ?? '')) ?: null;
        }
        if ($o->relationLoaded('rejector') && $o->rejector) {
            $payload['rejector_name'] = trim(($o->rejector->first_name ?? '').' '.($o->rejector->last_name ?? '')) ?: null;
        }

        return $payload;
    }
}
