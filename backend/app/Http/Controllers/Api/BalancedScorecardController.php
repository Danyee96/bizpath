<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BalancedScorecard;
use App\Models\User;
use App\Services\BscWorkflowNotifier;
use App\Services\UserDataScopeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

/**
 * Balanced scorecard units — SAIP-style approval cycle (draft → pending → approved | rejected).
 *
 * Aligns with saip-system StrategicPlanController (submit / approve / reject).
 */
class BalancedScorecardController extends Controller
{
    /**
     * GET /api/balanced-scorecards
     */
    public function index(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'view scorecards')) {
                return $deny;
            }

            $query = BalancedScorecard::query()
                ->with([
                    'creator:id,first_name,last_name',
                    'submitter:id,first_name,last_name',
                    'approver:id,first_name,last_name',
                    'rejector:id,first_name,last_name',
                ])
                ->orderBy('level')
                ->orderBy('name');

            /** @var User|null $user */
            $user = Auth::user();
            $scope = app(UserDataScopeService::class)->accessibleBalancedScorecardIds($user);
            if (is_array($scope)) {
                $query->whereIn('id', $scope);
            }

            if ($request->filled('status')) {
                $query->where('status', $request->status);
            }

            $items = $query->get();

            return response()->json([
                'success' => true,
                'data' => $items->map(fn ($i) => $this->format($i))->values(),
                'message' => 'Balanced scorecards retrieved successfully',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving balanced scorecards: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * GET /api/balanced-scorecards/parent-options
     *
     * Approved units (levels 1–2) eligible as parents when creating/editing — scoped for unit-based users,
     * full tree for creator-only roles (e.g. OSM Analyst) so they can attach under org roots while the main list stays creator-only.
     */
    public function parentOptions(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'create scorecards')) {
                return $deny;
            }

            /** @var User|null $user */
            $user = Auth::user();
            $scopeSvc = app(UserDataScopeService::class);

            $query = BalancedScorecard::query()
                ->where('status', 'approved')
                ->where('level', '<', 3)
                ->orderBy('level')
                ->orderBy('name');

            if (! $scopeSvc->hasUnrestrictedDataAccess($user)) {
                if ($scopeSvc->usesCreatorOnlyScorecardScope($user)) {
                    // Analysts: pick any approved parent — listing remains filtered to own creations only.
                } else {
                    $accessible = $scopeSvc->accessibleBalancedScorecardIds($user);
                    if ($accessible === [] || $accessible === null) {
                        $query->whereRaw('1 = 0');
                    } else {
                        $query->whereIn('id', $accessible);
                    }
                }
            }

            $rows = $query->get(['id', 'name', 'level']);

            return response()->json([
                'success' => true,
                'data' => $rows->map(fn ($row) => [
                    'id' => $row->id,
                    'name' => $row->name,
                    'level' => (int) $row->level,
                ])->values(),
                'message' => 'Parent options retrieved successfully',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving parent options: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/balanced-scorecards
     *
     * Body: name, parent_id?, as_draft? (boolean)
     * — Non-approvers → pending (awaiting approval); approvers → approved immediately.
     * — as_draft=true → draft (submit later via POST …/submit).
     */
    public function store(Request $request, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('create scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to create balanced scorecards.',
                ], 403);
            }

            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'parent_id' => ['nullable', 'integer', Rule::exists('balanced_scorecards', 'id')],
                'as_draft' => 'sometimes|boolean',
            ]);

            $validated['name'] = $this->normalizeBalancedScorecardName($validated['name']);

            $parent = null;
            $level = 1;

            if (! empty($validated['parent_id'])) {
                $parent = BalancedScorecard::findOrFail($validated['parent_id']);

                if ($parent->level >= 3) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Maximum depth is 3 levels. Cannot add a child to a Level 3 unit.',
                    ], 422);
                }

                $level = $parent->level + 1;

                if ($parent->status !== 'approved') {
                    return response()->json([
                        'success' => false,
                        'message' => 'Parent Balanced Scorecard must be approved before adding sub-units.',
                    ], 422);
                }
            } else {
                $rootExists = BalancedScorecard::whereNull('parent_id')->exists();
                if ($rootExists) {
                    return response()->json([
                        'success' => false,
                        'message' => 'A top-level Balanced Scorecard already exists. Please select a parent unit.',
                    ], 422);
                }
            }

            $scopeSvc = app(UserDataScopeService::class);
            if (! $scopeSvc->hasUnrestrictedDataAccess($user)) {
                if (empty($validated['parent_id'])) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Only Super Admin, OSM Manager, or System Administrator can create a top-level balanced scorecard unit.',
                    ], 403);
                }
                if (! $scopeSvc->usesCreatorOnlyScorecardScope($user)) {
                    if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $validated['parent_id'])) {
                        return $deny;
                    }
                }
                // Creator-only roles (e.g. OSM Analyst): may attach under any approved parent validated above.
            }

            $asDraft = $request->boolean('as_draft');

            if ($asDraft) {
                $payload = [
                    'status' => 'draft',
                    'submitted_at' => null,
                    'submitted_by' => null,
                    'approved_at' => null,
                    'approved_by' => null,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                    'approval_comment' => null,
                ];
            } elseif ($user->can('approve scorecards')) {
                $now = now();
                $payload = [
                    'status' => 'approved',
                    'submitted_at' => $now,
                    'submitted_by' => $user->id,
                    'approved_at' => $now,
                    'approved_by' => $user->id,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                    'approval_comment' => null,
                ];
            } else {
                $payload = [
                    'status' => 'pending',
                    'submitted_at' => now(),
                    'submitted_by' => $user->id,
                    'approved_at' => null,
                    'approved_by' => null,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                    'approval_comment' => null,
                ];
            }

            $bsc = BalancedScorecard::create(array_merge([
                'name' => $validated['name'],
                'level' => $level,
                'parent_id' => $validated['parent_id'] ?? null,
                'created_by' => $user->id,
            ], $payload));

            $bsc->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            if ($bsc->status !== 'draft') {
                $notifier->balancedScorecardCreated($bsc, $user);
            }

            return response()->json([
                'success' => true,
                'data' => $this->format($bsc),
                'message' => 'Balanced scorecard created successfully',
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating balanced scorecard: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * GET /api/balanced-scorecards/{id}
     */
    public function show(Request $request, string $id): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'view scorecards')) {
                return $deny;
            }

            $bsc = BalancedScorecard::with([
                'parent',
                'children',
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ])->findOrFail($id);

            if ($deny = $this->denyUnlessScorecardAccessible(Auth::user(), (int) $bsc->id)) {
                return $deny;
            }

            return response()->json([
                'success' => true,
                'data' => $this->format($bsc, withChildren: true),
                'message' => 'Balanced scorecard retrieved successfully',
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Balanced scorecard not found',
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving balanced scorecard: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * PUT /api/balanced-scorecards/{id}
     */
    public function update(Request $request, string $id, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            $bsc = BalancedScorecard::findOrFail($id);

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bsc->id)) {
                return $deny;
            }

            if (! $user || ! $this->canEditBalancedScorecard($user, $bsc)) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to edit this balanced scorecard.',
                ], 403);
            }

            $validated = $request->validate([
                'name' => 'sometimes|required|string|max:255',
                'parent_id' => ['sometimes', 'nullable', 'integer', Rule::exists('balanced_scorecards', 'id')],
            ]);

            if (array_key_exists('parent_id', $validated)) {
                if ($validated['parent_id'] === null) {
                    if ($bsc->parent_id !== null) {
                        return response()->json([
                            'success' => false,
                            'message' => 'Only the root Balanced Scorecard can have no parent.',
                        ], 422);
                    }
                } else {
                    if ((int) $validated['parent_id'] === (int) $bsc->id) {
                        return response()->json([
                            'success' => false,
                            'message' => 'A unit cannot be its own parent.',
                        ], 422);
                    }
                    $parent = BalancedScorecard::findOrFail($validated['parent_id']);
                    if ($parent->status !== 'approved') {
                        return response()->json([
                            'success' => false,
                            'message' => 'Parent Balanced Scorecard must be approved.',
                        ], 422);
                    }
                    if ($parent->level >= 3) {
                        return response()->json([
                            'success' => false,
                            'message' => 'Maximum depth is 3 levels.',
                        ], 422);
                    }
                    $bsc->level = $parent->level + 1;
                }
            }

            if (array_key_exists('name', $validated)) {
                $bsc->name = $validated['name'];
            }
            if (array_key_exists('parent_id', $validated)) {
                $bsc->parent_id = $validated['parent_id'];
            }
            $bsc->save();

            $fresh = $bsc->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            $notifier->balancedScorecardUpdated($fresh, $user);

            return response()->json([
                'success' => true,
                'data' => $this->format($fresh),
                'message' => 'Balanced scorecard updated successfully',
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Balanced scorecard not found',
            ], 404);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating balanced scorecard: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * DELETE /api/balanced-scorecards/{id}
     */
    public function destroy(string $id, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('delete scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to delete balanced scorecards.',
                ], 403);
            }

            $bsc = BalancedScorecard::findOrFail($id);

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bsc->id)) {
                return $deny;
            }

            if ($bsc->level === 1) {
                return response()->json([
                    'success' => false,
                    'message' => 'The root Balanced Scorecard cannot be deleted.',
                ], 422);
            }

            if ($bsc->children()->exists()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Cannot delete: this unit has sub-units. Delete or reassign them first.',
                ], 422);
            }

            $snapshot = ['name' => $bsc->name, 'created_by' => $bsc->created_by];

            $bsc->delete();

            $notifier->balancedScorecardDeleted($snapshot, $user);

            return response()->json([
                'success' => true,
                'message' => 'Balanced scorecard deleted successfully',
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Balanced scorecard not found',
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting balanced scorecard: '.$e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/balanced-scorecards/{id}/submit — draft or rejected → pending (or auto-approved).
     */
    public function submit(string $id, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            $bsc = BalancedScorecard::findOrFail($id);

            if (! in_array($bsc->status, ['draft', 'rejected'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Only draft or rejected balanced scorecards can be submitted for approval.',
                ], 422);
            }

            if (! $user || ! $this->canSubmitBalancedScorecard($user, $bsc)) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to submit this balanced scorecard.',
                ], 403);
            }

            if ($user->can('approve scorecards')) {
                $now = now();
                $bsc->update([
                    'status' => 'approved',
                    'submitted_at' => $now,
                    'submitted_by' => $user->id,
                    'approved_at' => $now,
                    'approved_by' => $user->id,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                ]);
                $message = 'Balanced scorecard approved automatically';
            } else {
                $bsc->update([
                    'status' => 'pending',
                    'submitted_at' => now(),
                    'submitted_by' => $user->id,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                ]);
                $message = 'Balanced scorecard submitted for approval';
            }

            $fresh = $bsc->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);

            if ($user->can('approve scorecards')) {
                $notifier->balancedScorecardAutoApproved($fresh, $user);
            } else {
                $notifier->balancedScorecardSubmitted($fresh, $user);
            }

            return response()->json([
                'success' => true,
                'message' => $message,
                'data' => $this->format($fresh),
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Balanced scorecard not found',
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/balanced-scorecards/{id}/approve
     */
    public function approve(Request $request, string $id, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to approve balanced scorecards.',
                ], 403);
            }

            $bsc = BalancedScorecard::findOrFail($id);

            if ($bsc->status === 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'This balanced scorecard is already approved.',
                ], 422);
            }

            if ($bsc->status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending balanced scorecards can be approved.',
                ], 422);
            }

            $validated = $request->validate([
                'approval_comment' => 'nullable|string|max:2000',
            ]);

            $bsc->update([
                'status' => 'approved',
                'approved_at' => now(),
                'approved_by' => $user->id,
                'approval_comment' => $validated['approval_comment'] ?? null,
                'rejected_at' => null,
                'rejected_by' => null,
                'rejection_reason' => null,
            ]);

            $fresh = $bsc->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            $notifier->balancedScorecardApproved($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Balanced scorecard approved successfully',
                'data' => $this->format($fresh),
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Balanced scorecard not found',
            ], 404);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/balanced-scorecards/{id}/reject
     */
    public function reject(Request $request, string $id, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to reject balanced scorecards.',
                ], 403);
            }

            $validated = $request->validate([
                'rejection_reason' => 'required|string|max:2000',
            ]);

            $bsc = BalancedScorecard::findOrFail($id);

            if ($bsc->status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending balanced scorecards can be rejected.',
                ], 422);
            }

            $bsc->update([
                'status' => 'rejected',
                'rejected_at' => now(),
                'rejected_by' => $user->id,
                'rejection_reason' => $validated['rejection_reason'],
                'approved_at' => null,
                'approved_by' => null,
                'approval_comment' => null,
            ]);

            $fresh = $bsc->fresh()->load([
                'creator:id,first_name,last_name',
                'submitter:id,first_name,last_name',
                'approver:id,first_name,last_name',
                'rejector:id,first_name,last_name',
            ]);
            $notifier->balancedScorecardRejected($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Balanced scorecard rejected',
                'data' => $this->format($fresh),
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Balanced scorecard not found',
            ], 404);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /** Strip invisible bidi/control chars and normalize whitespace (RTL-safe Latin titles). */
    private function normalizeBalancedScorecardName(string $name): string
    {
        $name = preg_replace('/[\x{200E}\x{200F}\x{202A}-\x{202E}\x{2066}-\x{2069}\x{FEFF}]/u', '', $name);

        return trim(preg_replace('/\s+/u', ' ', $name));
    }

    private function canEditBalancedScorecard(User $user, BalancedScorecard $bsc): bool
    {
        if ($user->can('edit scorecards')) {
            return true;
        }

        return (int) $bsc->created_by === (int) $user->id
            && in_array($bsc->status, ['draft', 'pending', 'rejected'], true);
    }

    private function canSubmitBalancedScorecard(User $user, BalancedScorecard $bsc): bool
    {
        if ($user->can('edit scorecards')) {
            return true;
        }

        return (int) $bsc->created_by === (int) $user->id;
    }

    /**
     * Format a model record for the frontend.
     */
    private function format(BalancedScorecard $bsc, bool $withChildren = false): array
    {
        $payload = [
            'id' => $bsc->id,
            'name' => $bsc->name,
            'level' => (int) $bsc->level,
            'type' => $bsc->type,
            'parent_id' => $bsc->parent_id,
            'created_by' => $bsc->created_by,
            'status' => $bsc->status ?? 'approved',
            'submitted_at' => optional($bsc->submitted_at)->toIso8601String(),
            'submitted_by' => $bsc->submitted_by,
            'approved_at' => optional($bsc->approved_at)->toIso8601String(),
            'approved_by' => $bsc->approved_by,
            'rejected_at' => optional($bsc->rejected_at)->toIso8601String(),
            'rejected_by' => $bsc->rejected_by,
            'rejection_reason' => $bsc->rejection_reason,
            'approval_comment' => $bsc->approval_comment,
            'created_at' => optional($bsc->created_at)->toIso8601String(),
            'updated_at' => optional($bsc->updated_at)->toIso8601String(),
        ];

        if ($bsc->relationLoaded('creator') && $bsc->creator) {
            $payload['creator_name'] = trim(($bsc->creator->first_name ?? '').' '.($bsc->creator->last_name ?? '')) ?: null;
        }
        if ($bsc->relationLoaded('submitter') && $bsc->submitter) {
            $payload['submitter_name'] = trim(($bsc->submitter->first_name ?? '').' '.($bsc->submitter->last_name ?? '')) ?: null;
        }
        if ($bsc->relationLoaded('approver') && $bsc->approver) {
            $payload['approver_name'] = trim(($bsc->approver->first_name ?? '').' '.($bsc->approver->last_name ?? '')) ?: null;
        }
        if ($bsc->relationLoaded('rejector') && $bsc->rejector) {
            $payload['rejector_name'] = trim(($bsc->rejector->first_name ?? '').' '.($bsc->rejector->last_name ?? '')) ?: null;
        }

        if ($withChildren) {
            $payload['children'] = $bsc->children->map(fn ($c) => $this->format($c))->values();
        }

        return $payload;
    }
}
