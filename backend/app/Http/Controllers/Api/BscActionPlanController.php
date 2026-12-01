<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BscActionPlan;
use App\Models\BscKpi;
use App\Models\User;
use App\Services\BscWorkflowNotifier;
use App\Services\UserDataScopeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

/**
 * BSC Action Plans — same approval lifecycle as objectives / KPI definitions:
 * draft → pending → approved | rejected; approvers = users with {@see User::can('approve scorecards')}.
 */
class BscActionPlanController extends Controller
{
    private const USER_COLS = 'id,first_name,last_name';

    private function relations(): array
    {
        return [
            'kpi:id,name,bsc_objective_id,status',
            'kpi.objective:id,balanced_scorecard_id,name',
            'creator:' . self::USER_COLS,
            'submitter:' . self::USER_COLS,
            'approver:' . self::USER_COLS,
            'rejector:' . self::USER_COLS,
        ];
    }

    private function scorecardIdForPlan(BscActionPlan $plan): ?int
    {
        $plan->loadMissing('kpi.objective');
        if (! $plan->kpi?->objective) {
            return null;
        }

        return (int) $plan->kpi->objective->balanced_scorecard_id;
    }

    private function canEditActionPlanDraftRejected(User $user, BscActionPlan $plan): bool
    {
        $st = $plan->approval_status ?? '';

        if (in_array($st, ['pending', 'approved'], true)) {
            return false;
        }

        if (! in_array($st, ['draft', 'rejected'], true)) {
            return false;
        }

        if ($user->can('manage action plans')) {
            return true;
        }

        return (int) $plan->created_by === (int) $user->id;
    }

    private function canSubmitActionPlan(User $user, BscActionPlan $plan): bool
    {
        if ($user->can('manage action plans')) {
            return true;
        }

        return (int) $plan->created_by === (int) $user->id;
    }

    private function format(BscActionPlan $plan): array
    {
        $payload = [
            'id'                => $plan->id,
            'action_id'         => $plan->action_id,
            'commentary_id'     => $plan->commentary_id,
            'bsc_kpi_id'        => $plan->bsc_kpi_id,
            'kpi_name'          => $plan->kpi?->name,
            'description'       => $plan->description,
            'owner'             => $plan->owner,
            'assign_date'       => $plan->assign_date?->toDateString(),
            'due_date'          => $plan->due_date?->toDateString(),
            'priority'          => $plan->priority,
            'approval_status'   => $plan->approval_status,
            'approval_comment'  => $plan->approval_comment,
            'rejection_reason'  => $plan->rejection_reason,
            'submitted_at'      => $plan->submitted_at?->toISOString(),
            'approved_at'       => $plan->approved_at?->toISOString(),
            'rejected_at'       => $plan->rejected_at?->toISOString(),
            'created_by'        => $plan->created_by,
            'submitted_by'      => $plan->submitted_by,
            'approved_by'       => $plan->approved_by,
            'rejected_by'       => $plan->rejected_by,
            'creator'           => $plan->creator ? ['id' => $plan->creator->id, 'name' => trim($plan->creator->first_name . ' ' . $plan->creator->last_name)] : null,
            'submitter'         => $plan->submitter ? ['id' => $plan->submitter->id, 'name' => trim($plan->submitter->first_name . ' ' . $plan->submitter->last_name)] : null,
            'approver'          => $plan->approver ? ['id' => $plan->approver->id, 'name' => trim($plan->approver->first_name . ' ' . $plan->approver->last_name)] : null,
            'rejector'          => $plan->rejector ? ['id' => $plan->rejector->id, 'name' => trim($plan->rejector->first_name . ' ' . $plan->rejector->last_name)] : null,
            'created_at'        => $plan->created_at?->toISOString(),
            'updated_at'        => $plan->updated_at?->toISOString(),
        ];

        return $payload;
    }

    public function index(Request $request): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if ($deny = $this->denyUnlessCan($user, 'view scorecards')) {
                return $deny;
            }

            $query = BscActionPlan::with($this->relations());

            $scope = app(UserDataScopeService::class)->accessibleBalancedScorecardIds($user);

            if ($request->filled('balanced_scorecard_id')) {
                $bid = (int) $request->balanced_scorecard_id;
                if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                    return $deny;
                }
                $query->whereHas('kpi.objective', fn ($q) => $q->where('balanced_scorecard_id', $bid));
            } elseif (is_array($scope)) {
                $query->whereHas('kpi.objective', fn ($q) => $q->whereIn('balanced_scorecard_id', $scope));
            }

            if ($request->filled('bsc_kpi_id')) {
                $query->where('bsc_kpi_id', $request->bsc_kpi_id);
            }

            if ($request->filled('approval_status') && $request->approval_status !== 'all') {
                $query->where('approval_status', $request->approval_status);
            }

            $plans = $query->orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'data'    => $plans->map(fn ($p) => $this->format($p))->values(),
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function store(Request $request, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if ($deny = $this->denyUnlessCanAny($user, ['manage action plans', 'edit scorecards'])) {
                return $deny;
            }

            $validated = $request->validate([
                'bsc_kpi_id'  => ['required', 'integer', Rule::exists('bsc_kpis', 'id')],
                'description' => 'required|string',
                'owner'       => 'nullable|string|max:255',
                'assign_date' => 'nullable|date',
                'due_date'    => 'nullable|date|after_or_equal:assign_date',
                'priority'    => ['nullable', Rule::in(['low', 'medium', 'high', 'critical'])],
                'as_draft'    => 'sometimes|boolean',
            ]);

            $kpi = BscKpi::with('objective')->findOrFail($validated['bsc_kpi_id']);
            if (! $kpi->objective) {
                return response()->json(['success' => false, 'message' => 'KPI has no linked objective.'], 422);
            }

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $kpi->objective->balanced_scorecard_id)) {
                return $deny;
            }

            if ($kpi->status !== 'approved') {
                return response()->json(['success' => false, 'message' => 'The KPI must be approved before adding action plans.'], 422);
            }

            unset($validated['as_draft']);
            $asDraft = $request->boolean('as_draft');

            if ($asDraft) {
                $initial = [
                    'approval_status'  => 'draft',
                    'submitted_at'     => null,
                    'submitted_by'     => null,
                    'approved_at'      => null,
                    'approved_by'      => null,
                    'rejected_at'      => null,
                    'rejected_by'      => null,
                    'rejection_reason' => null,
                    'approval_comment' => null,
                ];
            } elseif ($user->can('approve scorecards')) {
                $now = now();
                $initial = [
                    'approval_status'  => 'approved',
                    'submitted_at'     => $now,
                    'submitted_by'     => $user->id,
                    'approved_at'      => $now,
                    'approved_by'      => $user->id,
                    'rejected_at'      => null,
                    'rejected_by'      => null,
                    'rejection_reason' => null,
                    'approval_comment' => null,
                ];
            } else {
                $initial = [
                    'approval_status'  => 'pending',
                    'submitted_at'     => now(),
                    'submitted_by'     => $user->id,
                    'approved_at'      => null,
                    'approved_by'      => null,
                    'rejected_at'      => null,
                    'rejected_by'      => null,
                    'rejection_reason' => null,
                    'approval_comment' => null,
                ];
            }

            $plan = \DB::transaction(function () use ($validated, $user, $initial) {
                $seq = (BscActionPlan::max('id') ?? 0) + 1;

                return BscActionPlan::create(array_merge($validated, $initial, [
                    'action_id'     => 'ACT-' . str_pad((string) $seq, 3, '0', STR_PAD_LEFT),
                    'commentary_id' => 'COM-' . str_pad((string) $seq, 3, '0', STR_PAD_LEFT),
                    'priority'      => $validated['priority'] ?? 'medium',
                    'created_by'    => $user->id,
                ]));
            });

            $plan->load($this->relations());
            if (($plan->approval_status ?? '') !== 'draft') {
                $notifier->actionPlanCreated($plan, $user);
            }

            return response()->json([
                'success' => true,
                'message' => 'Action plan created',
                'data'    => $this->format($plan),
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function show(BscActionPlan $bscActionPlan): JsonResponse
    {
        try {
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if ($deny = $this->denyUnlessCan($user, 'view scorecards')) {
                return $deny;
            }

            $bscActionPlan->load($this->relations());
            $bid = $this->scorecardIdForPlan($bscActionPlan);
            if ($bid === null) {
                return response()->json(['success' => false, 'message' => 'Action plan has no linked objective.'], 422);
            }
            if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                return $deny;
            }

            return response()->json(['success' => true, 'data' => $this->format($bscActionPlan)]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, BscActionPlan $bscActionPlan): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            $bscActionPlan->load($this->relations());
            $bid = $this->scorecardIdForPlan($bscActionPlan);
            if ($bid === null) {
                return response()->json(['success' => false, 'message' => 'Action plan has no linked objective.'], 422);
            }
            if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                return $deny;
            }

            if (! $this->canEditActionPlanDraftRejected($user, $bscActionPlan)) {
                return response()->json(['success' => false, 'message' => 'You do not have permission to edit this action plan.'], 403);
            }

            $validated = $request->validate([
                'bsc_kpi_id'  => ['sometimes', 'integer', Rule::exists('bsc_kpis', 'id')],
                'description' => 'sometimes|required|string',
                'owner'       => 'nullable|string|max:255',
                'assign_date' => 'nullable|date',
                'due_date'    => 'nullable|date',
                'priority'    => ['nullable', Rule::in(['low', 'medium', 'high', 'critical'])],
            ]);

            if (array_key_exists('bsc_kpi_id', $validated)) {
                $kpi = BscKpi::with('objective')->findOrFail($validated['bsc_kpi_id']);
                if ($kpi->status !== 'approved') {
                    return response()->json(['success' => false, 'message' => 'The KPI must be approved.'], 422);
                }
                if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $kpi->objective->balanced_scorecard_id)) {
                    return $deny;
                }
            }

            $bscActionPlan->update($validated);
            $bscActionPlan->load($this->relations());

            return response()->json([
                'success' => true,
                'message' => 'Action plan updated',
                'data'    => $this->format($bscActionPlan),
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function destroy(BscActionPlan $bscActionPlan, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            $bscActionPlan->load($this->relations());
            $bid = $this->scorecardIdForPlan($bscActionPlan);
            if ($bid === null) {
                return response()->json(['success' => false, 'message' => 'Action plan has no linked objective.'], 422);
            }
            if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                return $deny;
            }

            $st = $bscActionPlan->approval_status ?? '';
            if (in_array($st, ['approved', 'pending'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Action plans awaiting approval or already approved cannot be deleted.',
                ], 422);
            }

            if ($user->can('manage action plans')) {
                //
            } elseif ((int) $bscActionPlan->created_by !== (int) $user->id) {
                return response()->json(['success' => false, 'message' => 'You do not have permission to delete this action plan.'], 403);
            }

            $snapshot = ['action_id' => $bscActionPlan->action_id, 'created_by' => $bscActionPlan->created_by];
            $bscActionPlan->delete();
            $notifier->actionPlanDeleted($snapshot, $user);

            return response()->json(['success' => true, 'message' => 'Action plan deleted']);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function submit(BscActionPlan $bscActionPlan, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            $bscActionPlan->load($this->relations());
            $bid = $this->scorecardIdForPlan($bscActionPlan);
            if ($bid === null) {
                return response()->json(['success' => false, 'message' => 'Action plan has no linked objective.'], 422);
            }
            if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                return $deny;
            }

            if (! $this->canSubmitActionPlan($user, $bscActionPlan)) {
                return response()->json(['success' => false, 'message' => 'You do not have permission to submit this action plan.'], 403);
            }

            if (! in_array($bscActionPlan->approval_status, ['draft', 'rejected'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Only draft or rejected action plans can be submitted for approval.',
                ], 422);
            }

            if ($user->can('approve scorecards')) {
                $now = now();
                $bscActionPlan->update([
                    'approval_status'  => 'approved',
                    'submitted_at'     => $now,
                    'submitted_by'     => $user->id,
                    'approved_at'      => $now,
                    'approved_by'      => $user->id,
                    'rejected_at'      => null,
                    'rejected_by'      => null,
                    'rejection_reason' => null,
                ]);
                $message = 'Action plan approved automatically';
            } else {
                $bscActionPlan->update([
                    'approval_status'  => 'pending',
                    'submitted_at'     => now(),
                    'submitted_by'     => $user->id,
                    'rejected_at'      => null,
                    'rejected_by'      => null,
                    'rejection_reason' => null,
                ]);
                $message = 'Action plan submitted for approval';
            }

            $fresh = $bscActionPlan->fresh()->load($this->relations());

            if ($user->can('approve scorecards')) {
                $notifier->actionPlanAutoApproved($fresh, $user);
            } else {
                $notifier->actionPlanSubmitted($fresh, $user);
            }

            return response()->json([
                'success' => true,
                'message' => $message,
                'data'    => $this->format($fresh),
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function approve(Request $request, BscActionPlan $bscActionPlan, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if (! $user->can('approve scorecards')) {
                return response()->json(['success' => false, 'message' => 'You do not have permission to approve action plans.'], 403);
            }

            $bscActionPlan->load($this->relations());
            $bid = $this->scorecardIdForPlan($bscActionPlan);
            if ($bid === null) {
                return response()->json(['success' => false, 'message' => 'Action plan has no linked objective.'], 422);
            }
            if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                return $deny;
            }

            if ($bscActionPlan->approval_status === 'approved') {
                return response()->json(['success' => false, 'message' => 'This action plan is already approved.'], 422);
            }

            if ($bscActionPlan->approval_status !== 'pending') {
                return response()->json(['success' => false, 'message' => 'Only pending action plans can be approved.'], 422);
            }

            $validated = $request->validate([
                'approval_comment' => 'nullable|string|max:2000',
            ]);

            $bscActionPlan->update([
                'approval_status'  => 'approved',
                'approved_at'      => now(),
                'approved_by'      => $user->id,
                'approval_comment' => $validated['approval_comment'] ?? null,
                'rejected_at'      => null,
                'rejected_by'      => null,
                'rejection_reason' => null,
            ]);

            $fresh = $bscActionPlan->fresh()->load($this->relations());
            $notifier->actionPlanApproved($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Action plan approved',
                'data'    => $this->format($fresh),
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function reject(Request $request, BscActionPlan $bscActionPlan, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if (! $user->can('approve scorecards')) {
                return response()->json(['success' => false, 'message' => 'You do not have permission to reject action plans.'], 403);
            }

            $bscActionPlan->load($this->relations());
            $bid = $this->scorecardIdForPlan($bscActionPlan);
            if ($bid === null) {
                return response()->json(['success' => false, 'message' => 'Action plan has no linked objective.'], 422);
            }
            if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                return $deny;
            }

            if ($bscActionPlan->approval_status !== 'pending') {
                return response()->json(['success' => false, 'message' => 'Only pending action plans can be rejected.'], 422);
            }

            $validated = $request->validate([
                'rejection_reason' => 'required|string|max:2000',
            ]);

            $bscActionPlan->update([
                'approval_status'  => 'rejected',
                'rejected_at'      => now(),
                'rejected_by'      => $user->id,
                'rejection_reason' => $validated['rejection_reason'],
                'approved_at'      => null,
                'approved_by'      => null,
                'approval_comment' => null,
            ]);

            $fresh = $bscActionPlan->fresh()->load($this->relations());
            $notifier->actionPlanRejected($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Action plan rejected',
                'data'    => $this->format($fresh),
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }
}
