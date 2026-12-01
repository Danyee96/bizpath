<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BscKpi;
use App\Models\BscObjective;
use App\Models\User;
use App\Services\BscWorkflowNotifier;
use App\Services\DashboardAggregationService;
use App\Services\UserDataScopeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

/**
 * KPI definitions + measurement updates — SAIP-style approval for both tracks.
 */
class BscKpiController extends Controller
{
    private const USER_COLUMNS = 'id,first_name,last_name';

    /** Roles that may amend approved KPI definitions / measurements on entity scorecards. */
    private const ENTITY_COORDINATOR_ROLES = ['Performance Coordinator', 'Power User (BU/SU/Subsidiary)'];

    /**
     * User relations + objective stub for KPI `format()` payloads.
     *
     * @return array<int, string>
     */
    private function relationsForKpiFormat(): array
    {
        return [
            'creator:'.self::USER_COLUMNS,
            'submitter:'.self::USER_COLUMNS,
            'approver:'.self::USER_COLUMNS,
            'rejector:'.self::USER_COLUMNS,
            'measurementsApprover:'.self::USER_COLUMNS,
            'measurementsSubmitter:'.self::USER_COLUMNS,
            'measurementsRejector:'.self::USER_COLUMNS,
            'objective:id,balanced_scorecard_id,name,perspective',
        ];
    }

    /**
     * GET /api/bsc-kpis?bsc_objective_id=1&balanced_scorecard_id=1
     */
    public function index(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'view kpis')) {
                return $deny;
            }

            $query = BscKpi::query()->with($this->relationsForKpiFormat());

            /** @var User|null $user */
            $user = Auth::user();
            $scope = app(UserDataScopeService::class)->accessibleBalancedScorecardIds($user);

            if ($request->filled('bsc_objective_id')) {
                $query->where('bsc_objective_id', $request->bsc_objective_id);
            }

            if ($request->filled('balanced_scorecard_id')) {
                $bid = (int) $request->balanced_scorecard_id;
                if ($deny = $this->denyUnlessScorecardAccessible($user, $bid)) {
                    return $deny;
                }
                $query->whereHas('objective', function ($q) use ($bid) {
                    $q->where('balanced_scorecard_id', $bid);
                });
            } elseif (is_array($scope)) {
                $query->whereHas('objective', function ($q) use ($scope) {
                    $q->whereIn('balanced_scorecard_id', $scope);
                });
            }

            if ($request->filled('measurement_frequency')) {
                $query->where('measurement_frequency', $request->measurement_frequency);
            }

            $kpis = $query->with('objective:id,balanced_scorecard_id,name,perspective')->orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'data'    => $kpis->map(fn ($k) => $this->format($k))->values(),
            ]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * POST /api/bsc-kpis — KPI definition lifecycle starts here.
     */
    public function store(Request $request, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            if ($deny = $this->denyUnlessCanAny($user, ['create kpis', 'edit kpis'])) {
                return $deny;
            }

            $validated = $request->validate([
                'bsc_objective_id'      => ['required', 'integer', Rule::exists('bsc_objectives', 'id')],
                'name'                  => 'required|string|max:255',
                'description'           => 'nullable|string',
                'kpi_type'              => ['required', Rule::in(['higher_is_better', 'lower_is_better', 'milestone'])],
                'measurement_frequency' => ['required', Rule::in(['Monthly', 'Quarterly', 'Semi-Annual', 'Annual'])],
                'unit_of_measurement'   => 'required|string|max:50',
                'weight'                => 'nullable|numeric|min:0|max:100',
                'baseline'              => 'nullable|numeric',
                'final_target'          => 'required|numeric',
                'period_targets'        => 'nullable|array',
                'period_targets.*.period' => 'required|string',
                'period_targets.*.label'  => 'required|string',
                'period_targets.*.target' => 'nullable|numeric',
                'period_targets.*.actual' => 'nullable|numeric',
                'quarter_scores'        => 'nullable|array',
                'as_draft'              => 'sometimes|boolean',
            ]);

            $objective = BscObjective::with('balancedScorecard')->findOrFail($validated['bsc_objective_id']);

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $objective->balanced_scorecard_id)) {
                return $deny;
            }

            if ($objective->status !== 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'The objective must be approved before adding KPIs.',
                ], 422);
            }

            if ($objective->balancedScorecard->status !== 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'The Balanced Scorecard for this objective must be approved before adding KPIs.',
                ], 422);
            }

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

            // Measurement track: draft workflow until first submission; migrated rows stay approved.
            if (($validated['status'] ?? '') === 'approved') {
                $validated['measurements_status'] = 'draft';
                $validated['measurements_submitted_at'] = null;
                $validated['measurements_submitted_by'] = null;
                $validated['measurements_approved_at'] = null;
                $validated['measurements_approved_by'] = null;
                $validated['measurements_rejected_at'] = null;
                $validated['measurements_rejected_by'] = null;
                $validated['measurements_rejection_reason'] = null;
                $validated['measurements_approval_comment'] = null;
            } else {
                $validated['measurements_status'] = 'approved';
                // Allow entering draft actuals before definition approval without dual workflow confusion:
                // measurements remain approved until definition is approved (then reset to draft above path won't run until approve).
                // For pending/draft KPI definition, lock measurements edits via controller until definition approved.
            }

            $kpi = BscKpi::create($validated);

            $kpi->load($this->relationsForKpiFormat());
            if (($kpi->status ?? '') !== 'draft') {
                $notifier->kpiCreated($kpi, $user);
            }

            return response()->json([
                'success' => true,
                'data'    => $this->format($kpi),
                'message' => 'KPI created successfully',
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'message' => 'Validation failed', 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * GET /api/bsc-kpis/{id}
     */
    public function show(Request $request, BscKpi $bscKpi): JsonResponse
    {
        if ($deny = $this->denyUnlessCan(Auth::user(), 'view kpis')) {
            return $deny;
        }

        $bscKpi->loadMissing(['objective']);
        if (! $bscKpi->objective) {
            return response()->json([
                'success' => false,
                'message' => 'KPI has no linked objective.',
            ], 422);
        }

        if ($deny = $this->denyUnlessScorecardAccessible(Auth::user(), (int) $bscKpi->objective->balanced_scorecard_id)) {
            return $deny;
        }

        return response()->json([
            'success' => true,
            'data'    => $this->format($bscKpi->load($this->relationsForKpiFormat())),
        ]);
    }

    /**
     * GET /api/bsc-kpis/{id}/performance-detail
     *
     * Query: period_scope (quarterly|annual), period (e.g. q3-2024)
     */
    public function performanceDetail(Request $request, BscKpi $bscKpi, DashboardAggregationService $aggregator): JsonResponse
    {
        if ($deny = $this->denyUnlessCan(Auth::user(), 'view kpis')) {
            return $deny;
        }

        $bscKpi->loadMissing(['objective']);
        if (! $bscKpi->objective) {
            return response()->json([
                'success' => false,
                'message' => 'KPI has no linked objective.',
            ], 422);
        }

        if ($deny = $this->denyUnlessScorecardAccessible(Auth::user(), (int) $bscKpi->objective->balanced_scorecard_id)) {
            return $deny;
        }

        $validated = $request->validate([
            'period_scope' => ['sometimes', 'string', Rule::in(['quarterly', 'annual'])],
            'period' => ['sometimes', 'string', 'max:32'],
        ]);

        $periodScope = $validated['period_scope'] ?? 'quarterly';
        $defaultPeriod = 'q3-'.date('Y');
        $period = $validated['period'] ?? $defaultPeriod;

        $payload = $aggregator->buildKpiPerformanceDetail(
            $bscKpi->fresh()->load(['objective:id,balanced_scorecard_id,name,perspective']),
            $periodScope,
            $period
        );

        return response()->json([
            'success' => true,
            'data' => $payload,
        ]);
    }

    /**
     * PUT /api/bsc-kpis/{id}
     *
     * intent=definition (default) — KPI metadata/targets (not measurement actuals-only endpoint).
     * intent=measurements — period_targets actual values merged into stored rows by measurement_frequency;
     * targets stay unchanged (approved-definition KPI). Requires approved KPI definition + editable measurements workflow.
     */
    public function update(Request $request, BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            $intent = $request->input('intent', 'definition');
            if ($intent === 'measurements') {
                return $this->updateMeasurementsPayload($request, $bscKpi);
            }

            return $this->updateDefinitionPayload($request, $bscKpi, $notifier);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'message' => 'Validation failed', 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    private function updateDefinitionPayload(Request $request, BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        /** @var User|null $user */
        $user = Auth::user();
        if (! $user || ! $this->canEditKpiDefinition($user, $bscKpi)) {
            return response()->json([
                'success' => false,
                'message' => 'You do not have permission to edit this KPI definition.',
            ], 403);
        }

        $bscKpi->loadMissing('objective');
        if (! $bscKpi->objective) {
            return response()->json([
                'success' => false,
                'message' => 'KPI has no linked objective.',
            ], 422);
        }

        if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bscKpi->objective->balanced_scorecard_id)) {
            return $deny;
        }

        $validated = $request->validate([
            'bsc_objective_id'      => ['sometimes', 'integer', Rule::exists('bsc_objectives', 'id')],
            'name'                  => 'sometimes|required|string|max:255',
            'description'           => 'nullable|string',
            'kpi_type'              => ['sometimes', Rule::in(['higher_is_better', 'lower_is_better', 'milestone'])],
            'measurement_frequency' => ['sometimes', Rule::in(['Monthly', 'Quarterly', 'Semi-Annual', 'Annual'])],
            'unit_of_measurement'   => 'sometimes|required|string|max:50',
            'weight'                => 'nullable|numeric|min:0|max:100',
            'baseline'              => 'nullable|numeric',
            'final_target'          => 'sometimes|required|numeric',
            'period_targets'        => 'nullable|array',
            'period_targets.*.period' => 'required|string',
            'period_targets.*.label'  => 'required|string',
            'period_targets.*.target' => 'nullable|numeric',
            'period_targets.*.actual' => 'nullable|numeric',
            'quarter_scores'        => 'nullable|array',
        ]);

        $wasApprovedDefinition = ($bscKpi->status ?? '') === 'approved'
            && $user->hasRole(self::ENTITY_COORDINATOR_ROLES);

        if (array_key_exists('bsc_objective_id', $validated)) {
            $objective = BscObjective::with('balancedScorecard')->findOrFail($validated['bsc_objective_id']);
            if ($objective->status !== 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'The objective must be approved before linking KPIs.',
                ], 422);
            }
            if ($objective->balancedScorecard->status !== 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'The Balanced Scorecard must be approved.',
                ], 422);
            }
        }

        if ($wasApprovedDefinition) {
            $validated['status'] = 'pending';
            $validated['submitted_at'] = now();
            $validated['submitted_by'] = $user->id;
            $validated['approved_at'] = null;
            $validated['approved_by'] = null;
            $validated['approval_comment'] = null;
            $validated['rejected_at'] = null;
            $validated['rejected_by'] = null;
            $validated['rejection_reason'] = null;
            $validated['measurements_status'] = 'draft';
            $validated['measurements_submitted_at'] = null;
            $validated['measurements_submitted_by'] = null;
            $validated['measurements_approved_at'] = null;
            $validated['measurements_approved_by'] = null;
            $validated['measurements_rejected_at'] = null;
            $validated['measurements_rejected_by'] = null;
            $validated['measurements_rejection_reason'] = null;
            $validated['measurements_approval_comment'] = null;
        }

        $bscKpi->update($validated);

        $fresh = $bscKpi->fresh()->load($this->relationsForKpiFormat());
        $notifier->kpiUpdated($fresh, $user);

        return response()->json([
            'success' => true,
            'data'    => $this->format($fresh),
            'message' => 'KPI updated successfully',
        ]);
    }

    private function updateMeasurementsPayload(Request $request, BscKpi $bscKpi): JsonResponse
    {
        /** @var User|null $user */
        $user = Auth::user();
        if (! $user || ! $this->canEditMeasurements($user, $bscKpi)) {
            return response()->json([
                'success' => false,
                'message' => 'You do not have permission to edit KPI measurements.',
            ], 403);
        }

        $bscKpi->loadMissing('objective');
        if (! $bscKpi->objective) {
            return response()->json([
                'success' => false,
                'message' => 'KPI has no linked objective.',
            ], 422);
        }

        if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bscKpi->objective->balanced_scorecard_id)) {
            return $deny;
        }

        if ($bscKpi->status !== 'approved') {
            return response()->json([
                'success' => false,
                'message' => 'The KPI definition must be approved before updating measurements.',
            ], 422);
        }

        $validated = $request->validate([
            'period_targets' => 'nullable|array',
            'period_targets.*.period' => 'required|string',
            'period_targets.*.label'  => 'required|string',
            'period_targets.*.target' => 'nullable|numeric',
            'period_targets.*.actual' => 'nullable|numeric',
        ]);

        $mergedPeriodTargets = $this->mergeMeasurementActualsIntoExistingPeriodTargets(
            $bscKpi,
            $validated['period_targets'] ?? null
        );

        $payload = ['period_targets' => $mergedPeriodTargets];

        if (($bscKpi->measurements_status ?? '') === 'approved'
            && $user->hasRole(self::ENTITY_COORDINATOR_ROLES)) {
            $payload['measurements_status'] = 'draft';
            $payload['measurements_submitted_at'] = null;
            $payload['measurements_submitted_by'] = null;
            $payload['measurements_approved_at'] = null;
            $payload['measurements_approved_by'] = null;
            $payload['measurements_approval_comment'] = null;
        }

        $bscKpi->update($payload);

        return response()->json([
            'success' => true,
            'data'    => $this->format($bscKpi->fresh()->load($this->relationsForKpiFormat())),
            'message' => 'KPI measurements updated',
        ]);
    }

    /**
     * DELETE /api/bsc-kpis/{id}
     */
    public function destroy(BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user) {
                return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
            }

            $bscKpi->loadMissing('objective');
            if (! $bscKpi->objective) {
                return response()->json([
                    'success' => false,
                    'message' => 'KPI has no linked objective.',
                ], 422);
            }

            if ($deny = $this->denyUnlessScorecardAccessible($user, (int) $bscKpi->objective->balanced_scorecard_id)) {
                return $deny;
            }

            $defStatus = $bscKpi->status ?? '';
            if (in_array($defStatus, ['approved', 'pending'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'KPI definitions awaiting approval or already approved cannot be deleted.',
                ], 422);
            }

            if ($user->can('edit scorecards')) {
                //
            } elseif ((int) $bscKpi->created_by !== (int) $user->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to delete this KPI.',
                ], 403);
            }

            $snapshot = ['name' => $bscKpi->name, 'created_by' => $bscKpi->created_by];

            $bscKpi->delete();

            $notifier->kpiDeleted($snapshot, $user);

            return response()->json(['success' => true, 'message' => 'KPI deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function submit(BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $this->canSubmitKpi($user, $bscKpi)) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to submit this KPI.',
                ], 403);
            }

            if (! in_array($bscKpi->status, ['draft', 'rejected'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Only draft or rejected KPIs can be submitted for approval.',
                ], 422);
            }

            if ($user->can('approve scorecards')) {
                $now = now();
                $bscKpi->update([
                    'status' => 'approved',
                    'submitted_at' => $now,
                    'submitted_by' => $user->id,
                    'approved_at' => $now,
                    'approved_by' => $user->id,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                    'measurements_status' => 'draft',
                    'measurements_submitted_at' => null,
                    'measurements_submitted_by' => null,
                    'measurements_approved_at' => null,
                    'measurements_approved_by' => null,
                    'measurements_rejected_at' => null,
                    'measurements_rejected_by' => null,
                    'measurements_rejection_reason' => null,
                    'measurements_approval_comment' => null,
                ]);
                $message = 'KPI definition approved automatically';
            } else {
                $bscKpi->update([
                    'status' => 'pending',
                    'submitted_at' => now(),
                    'submitted_by' => $user->id,
                    'rejected_at' => null,
                    'rejected_by' => null,
                    'rejection_reason' => null,
                ]);
                $message = 'KPI submitted for approval';
            }

            $fresh = $bscKpi->fresh()->load($this->relationsForKpiFormat());

            if ($user->can('approve scorecards')) {
                $notifier->kpiAutoApproved($fresh, $user);
            } else {
                $notifier->kpiSubmitted($fresh, $user);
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

    public function approve(Request $request, BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to approve KPIs.',
                ], 403);
            }

            if ($bscKpi->status === 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'This KPI definition is already approved.',
                ], 422);
            }

            if ($bscKpi->status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending KPI definitions can be approved.',
                ], 422);
            }

            $validated = $request->validate([
                'approval_comment' => 'nullable|string|max:2000',
            ]);

            $bscKpi->update([
                'status' => 'approved',
                'approved_at' => now(),
                'approved_by' => $user->id,
                'approval_comment' => $validated['approval_comment'] ?? null,
                'rejected_at' => null,
                'rejected_by' => null,
                'rejection_reason' => null,
                'measurements_status' => 'draft',
                'measurements_submitted_at' => null,
                'measurements_submitted_by' => null,
                'measurements_approved_at' => null,
                'measurements_approved_by' => null,
                'measurements_rejected_at' => null,
                'measurements_rejected_by' => null,
                'measurements_rejection_reason' => null,
                'measurements_approval_comment' => null,
            ]);

            $fresh = $bscKpi->fresh()->load($this->relationsForKpiFormat());
            $notifier->kpiApproved($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'KPI definition approved',
                'data' => $this->format($fresh),
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function reject(Request $request, BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to reject KPIs.',
                ], 403);
            }

            $validated = $request->validate([
                'rejection_reason' => 'required|string|max:2000',
            ]);

            if ($bscKpi->status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending KPI definitions can be rejected.',
                ], 422);
            }

            $bscKpi->update([
                'status' => 'rejected',
                'rejected_at' => now(),
                'rejected_by' => $user->id,
                'rejection_reason' => $validated['rejection_reason'],
                'approved_at' => null,
                'approved_by' => null,
                'approval_comment' => null,
            ]);

            $fresh = $bscKpi->fresh()->load($this->relationsForKpiFormat());
            $notifier->kpiRejected($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'KPI definition rejected',
                'data' => $this->format($fresh),
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function submitMeasurements(BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $this->canSubmitMeasurements($user, $bscKpi)) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to submit KPI measurements.',
                ], 403);
            }

            if ($bscKpi->status !== 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'The KPI definition must be approved before submitting measurements.',
                ], 422);
            }

            if (! in_array($bscKpi->measurements_status, ['draft', 'rejected'], true)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Only draft or rejected measurements can be submitted for approval.',
                ], 422);
            }

            if ($user->can('approve scorecards')) {
                $now = now();
                $bscKpi->update([
                    'measurements_status' => 'approved',
                    'measurements_submitted_at' => $now,
                    'measurements_submitted_by' => $user->id,
                    'measurements_approved_at' => $now,
                    'measurements_approved_by' => $user->id,
                    'measurements_rejected_at' => null,
                    'measurements_rejected_by' => null,
                    'measurements_rejection_reason' => null,
                ]);
                $message = 'Measurements approved automatically';
            } else {
                $bscKpi->update([
                    'measurements_status' => 'pending',
                    'measurements_submitted_at' => now(),
                    'measurements_submitted_by' => $user->id,
                    'measurements_rejected_at' => null,
                    'measurements_rejected_by' => null,
                    'measurements_rejection_reason' => null,
                ]);
                $message = 'Measurements submitted for approval';
            }

            $fresh = $bscKpi->fresh()->load($this->relationsForKpiFormat());

            if ($user->can('approve scorecards')) {
                $notifier->kpiMeasurementsAutoApproved($fresh, $user);
            } else {
                $notifier->kpiMeasurementsSubmitted($fresh, $user);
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

    public function approveMeasurements(Request $request, BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to approve measurements.',
                ], 403);
            }

            if ($bscKpi->measurements_status === 'approved') {
                return response()->json([
                    'success' => false,
                    'message' => 'Measurements are already approved.',
                ], 422);
            }

            if ($bscKpi->measurements_status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending measurements can be approved.',
                ], 422);
            }

            $validated = $request->validate([
                'approval_comment' => 'nullable|string|max:2000',
            ]);

            $bscKpi->update([
                'measurements_status' => 'approved',
                'measurements_approved_at' => now(),
                'measurements_approved_by' => $user->id,
                'measurements_approval_comment' => $validated['approval_comment'] ?? null,
                'measurements_rejected_at' => null,
                'measurements_rejected_by' => null,
                'measurements_rejection_reason' => null,
            ]);

            $fresh = $bscKpi->fresh()->load($this->relationsForKpiFormat());
            $notifier->kpiMeasurementsApproved($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Measurements approved',
                'data' => $this->format($fresh),
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function rejectMeasurements(Request $request, BscKpi $bscKpi, BscWorkflowNotifier $notifier): JsonResponse
    {
        try {
            /** @var User|null $user */
            $user = Auth::user();
            if (! $user || ! $user->can('approve scorecards')) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to reject measurements.',
                ], 403);
            }

            $validated = $request->validate([
                'rejection_reason' => 'required|string|max:2000',
            ]);

            if ($bscKpi->measurements_status !== 'pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending measurements can be rejected.',
                ], 422);
            }

            $bscKpi->update([
                'measurements_status' => 'rejected',
                'measurements_rejected_at' => now(),
                'measurements_rejected_by' => $user->id,
                'measurements_rejection_reason' => $validated['rejection_reason'],
                'measurements_approved_at' => null,
                'measurements_approved_by' => null,
                'measurements_approval_comment' => null,
            ]);

            $fresh = $bscKpi->fresh()->load($this->relationsForKpiFormat());
            $notifier->kpiMeasurementsRejected($fresh, $user);

            return response()->json([
                'success' => true,
                'message' => 'Measurements rejected',
                'data' => $this->format($fresh),
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Gate: who can edit the KPI *definition* (name, weight, targets, type, frequency, etc.)
     *
     * ✅ Performance Coordinator / Power User — can edit draft/rejected; can re-edit approved (triggers re-approval).
     * ✅ OSM Analyst, System Administrator, Super Admin — have `edit kpis` or `create kpis` permission.
     * ❌ Data Contributor — only has `enter kpi actuals`; CANNOT edit definitions.
     * ❌ Anyone when status = pending — locked while awaiting approval.
     */
    private function canEditKpiDefinition(User $user, BscKpi $k): bool
    {
        $status = $k->status ?? '';

        if ($status === 'pending') {
            return false;
        }

        if (in_array($status, ['draft', 'rejected'], true)) {
            return $user->can('edit kpis') || $user->can('create kpis');
        }

        if ($status === 'approved') {
            return $user->hasRole(self::ENTITY_COORDINATOR_ROLES)
                && ($user->can('edit kpis') || $user->can('create kpis'));
        }

        return false;
    }

    private function canSubmitKpi(User $user, BscKpi $k): bool
    {
        return $user->can('edit kpis') || $user->can('create kpis');
    }

    /**
     * Gate: who can edit KPI *measurements* (actual values only, per reporting frequency).
     *
     * ✅ Data Contributor — has `enter kpi actuals`; can enter actuals on draft/rejected measurement rows.
     *    They can ONLY update actuals — targets are preserved server-side by mergeMeasurementActualsIntoExistingPeriodTargets().
     * ✅ Performance Coordinator / Power User — can also enter actuals AND re-open already-approved measurement rows.
     * ✅ OSM Analyst, System Administrator, Super Admin — have `enter kpi actuals` or `edit kpis`.
     * ❌ status = pending — locked while awaiting approval.
     * ❌ KPI definition must be approved first.
     */
    private function canEditMeasurements(User $user, BscKpi $k): bool
    {
        if ($k->status !== 'approved') {
            return false;
        }

        $ms = $k->measurements_status ?? 'approved';

        if ($ms === 'pending') {
            return false;
        }

        if (in_array($ms, ['draft', 'rejected'], true)) {
            return $user->can('enter kpi actuals')
                || $user->can('edit kpis')
                || $user->can('create kpis');
        }

        if ($ms === 'approved') {
            return $user->hasRole(self::ENTITY_COORDINATOR_ROLES)
                && ($user->can('enter kpi actuals')
                    || $user->can('edit kpis')
                    || $user->can('create kpis'));
        }

        return false;
    }

    private function canSubmitMeasurements(User $user, BscKpi $k): bool
    {
        if ($k->status !== 'approved') {
            return false;
        }

        if (! in_array($k->measurements_status, ['draft', 'rejected'], true)) {
            return false;
        }

        return $user->can('enter kpi actuals')
            || $user->can('edit kpis')
            || $user->can('create kpis');
    }

    /**
     * Slots aligned with frontend period rows (m1–m12, q1–q4, h1–h2, annual).
     *
     * @return list<string>
     */
    private function allowedMeasurementSlots(string $frequency): array
    {
        return match ($frequency) {
            'Monthly' => array_map(static fn (int $i): string => 'm'.$i, range(1, 12)),
            'Quarterly' => ['q1', 'q2', 'q3', 'q4'],
            'Semi-Annual' => ['h1', 'h2'],
            'Annual' => ['annual'],
            default => [],
        };
    }

    /**
     * Maps legacy/UI period keys (e.g. q1_q1) to canonical slots (q1) for merging actuals.
     */
    private function canonicalMeasurementPeriodSlot(string $period, string $frequency): ?string
    {
        $p = strtolower(trim($period));

        return match ($frequency) {
            'Monthly' => preg_match('/^m(\d{1,2})$/', $p, $m)
                ? 'm'.max(1, min(12, (int) $m[1]))
                : null,
            'Quarterly' => (function () use ($p) {
                if (preg_match('/^q(\d)_q\d$/', $p, $m)) {
                    $q = max(1, min(4, (int) $m[1]));

                    return 'q'.$q;
                }
                if (preg_match('/^q(\d)$/', $p, $m)) {
                    $q = (int) $m[1];
                    if ($q >= 1 && $q <= 4) {
                        return 'q'.$q;
                    }
                }

                return null;
            })(),
            'Semi-Annual' => preg_match('/^h(\d)$/', $p, $m) && (int) $m[1] >= 1 && (int) $m[1] <= 2
                ? 'h'.(int) $m[1]
                : null,
            'Annual' => $p === 'annual' ? 'annual' : null,
            default => null,
        };
    }

    /**
     * Applies incoming actual values onto stored period_targets for approved KPIs.
     * Targets and labels stay unchanged; only frequency-aligned buckets receive new actuals.
     *
     * @param  array<int, array<string, mixed>>|null  $incomingRows
     * @return array<int, array<string, mixed>>
     */
    private function mergeMeasurementActualsIntoExistingPeriodTargets(BscKpi $kpi, ?array $incomingRows): array
    {
        $frequency = $kpi->measurement_frequency ?? 'Quarterly';
        $existing = $kpi->period_targets ?? [];

        if (! is_array($existing)) {
            $existing = [];
        }

        if ($incomingRows === null || $incomingRows === []) {
            return $existing;
        }

        $allowed = array_flip($this->allowedMeasurementSlots($frequency));

        $incomingByCanon = [];
        foreach ($incomingRows as $idx => $row) {
            $periodRaw = (string) ($row['period'] ?? '');
            $canon = $this->canonicalMeasurementPeriodSlot($periodRaw, $frequency);
            if ($canon === null || ! isset($allowed[$canon])) {
                throw ValidationException::withMessages([
                    "period_targets.$idx.period" => ["Period «{$periodRaw}» is not valid for {$frequency} measurement frequency."],
                ]);
            }
            $incomingByCanon[$canon] = array_key_exists('actual', $row) ? $row['actual'] : null;
        }

        $merged = [];
        foreach ($existing as $row) {
            $periodRaw = (string) ($row['period'] ?? '');
            $canon = $this->canonicalMeasurementPeriodSlot($periodRaw, $frequency);
            if ($canon !== null && array_key_exists($canon, $incomingByCanon)) {
                $row['actual'] = $incomingByCanon[$canon];
            }
            $merged[] = $row;
        }

        return $merged;
    }

    private function format(BscKpi $k): array
    {
        $payload = [
            'id'                    => $k->id,
            'bsc_objective_id'      => $k->bsc_objective_id,
            'objective'             => $k->relationLoaded('objective') ? [
                'id'                    => $k->objective?->id,
                'balanced_scorecard_id' => $k->objective?->balanced_scorecard_id,
                'name'                  => $k->objective?->name,
                'perspective'           => $k->objective?->perspective,
            ] : null,
            'created_by'            => $k->created_by,
            'status'                => $k->status ?? 'approved',
            'submitted_at'          => optional($k->submitted_at)->toIso8601String(),
            'submitted_by'          => $k->submitted_by,
            'approved_at'           => optional($k->approved_at)->toIso8601String(),
            'approved_by'           => $k->approved_by,
            'rejected_at'           => optional($k->rejected_at)->toIso8601String(),
            'rejected_by'           => $k->rejected_by,
            'rejection_reason'      => $k->rejection_reason,
            'approval_comment'      => $k->approval_comment,
            'measurements_status'   => $k->measurements_status ?? 'approved',
            'measurements_submitted_at' => optional($k->measurements_submitted_at)->toIso8601String(),
            'measurements_submitted_by' => $k->measurements_submitted_by,
            'measurements_approved_at' => optional($k->measurements_approved_at)->toIso8601String(),
            'measurements_approved_by' => $k->measurements_approved_by,
            'measurements_rejected_at' => optional($k->measurements_rejected_at)->toIso8601String(),
            'measurements_rejected_by' => $k->measurements_rejected_by,
            'measurements_rejection_reason' => $k->measurements_rejection_reason,
            'measurements_approval_comment' => $k->measurements_approval_comment,
            'name'                  => $k->name,
            'description'           => $k->description,
            'kpi_type'              => $k->kpi_type,
            'measurement_frequency' => $k->measurement_frequency,
            'unit_of_measurement'   => $k->unit_of_measurement,
            'weight'                => $k->weight,
            'baseline'              => $k->baseline,
            'final_target'          => $k->final_target,
            'period_targets'        => $k->period_targets ?? [],
            'quarter_scores'        => $k->quarter_scores ?? (object) [],
            'created_at'            => optional($k->created_at)->toIso8601String(),
            'updated_at'            => optional($k->updated_at)->toIso8601String(),
        ];

        if ($k->relationLoaded('creator') && $k->creator) {
            $payload['creator_name'] = trim(($k->creator->first_name ?? '').' '.($k->creator->last_name ?? '')) ?: null;
        }
        if ($k->relationLoaded('submitter') && $k->submitter) {
            $payload['submitter_name'] = trim(($k->submitter->first_name ?? '').' '.($k->submitter->last_name ?? '')) ?: null;
        }
        if ($k->relationLoaded('approver') && $k->approver) {
            $payload['approver_name'] = trim(($k->approver->first_name ?? '').' '.($k->approver->last_name ?? '')) ?: null;
        }
        if ($k->relationLoaded('rejector') && $k->rejector) {
            $payload['rejector_name'] = trim(($k->rejector->first_name ?? '').' '.($k->rejector->last_name ?? '')) ?: null;
        }
        if ($k->relationLoaded('measurementsApprover') && $k->measurementsApprover) {
            $payload['measurements_approver_name'] = trim(($k->measurementsApprover->first_name ?? '').' '.($k->measurementsApprover->last_name ?? '')) ?: null;
        }
        if ($k->relationLoaded('measurementsSubmitter') && $k->measurementsSubmitter) {
            $payload['measurements_submitter_name'] = trim(($k->measurementsSubmitter->first_name ?? '').' '.($k->measurementsSubmitter->last_name ?? '')) ?: null;
        }
        if ($k->relationLoaded('measurementsRejector') && $k->measurementsRejector) {
            $payload['measurements_rejector_name'] = trim(($k->measurementsRejector->first_name ?? '').' '.($k->measurementsRejector->last_name ?? '')) ?: null;
        }

        return $payload;
    }
}
