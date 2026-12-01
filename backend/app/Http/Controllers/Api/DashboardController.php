<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DashboardAggregationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class DashboardController extends Controller
{
    /**
     * GET /api/dashboard
     *
     * Query:
     *  - tab: executive | subsidiary | kpi_detail
     *  - period_scope: quarterly | annual
     *  - period: q1-2024 | q2-2024 | q3-2024 | q4-2024
     *  - balanced_scorecard_id: optional scope (subsidiary / BU subtree)
     */
    public function index(Request $request, DashboardAggregationService $aggregator): JsonResponse
    {
        try {
            $dashboardPermissions = ['executive dashboard', 'subsidiary dashboard', 'kpi dashboard'];
            if ($deny = $this->denyUnlessCanAny($request->user(), $dashboardPermissions)) {
                return $deny;
            }

            $validated = $request->validate([
                'tab' => ['sometimes', 'string', Rule::in(['executive', 'subsidiary', 'kpi_detail'])],
                'period_scope' => ['sometimes', 'string', Rule::in(['quarterly', 'annual'])],
                'period' => ['sometimes', 'string', 'max:32'],
                'balanced_scorecard_id' => ['sometimes', 'nullable', 'integer', 'exists:balanced_scorecards,id'],
            ]);

            $tabMap = [
                'executive' => 'executive dashboard',
                'subsidiary' => 'subsidiary dashboard',
                'kpi_detail' => 'kpi dashboard',
            ];

            $user = $request->user();
            $tab = $validated['tab'] ?? null;

            if ($tab === null) {
                foreach (['executive', 'subsidiary', 'kpi_detail'] as $candidate) {
                    if ($user->can($tabMap[$candidate])) {
                        $tab = $candidate;
                        break;
                    }
                }
                if ($tab === null) {
                    return response()->json([
                        'success' => false,
                        'message' => 'You do not have permission to view the dashboard.',
                    ], 403);
                }
            } elseif (! $user->can($tabMap[$tab])) {
                return response()->json([
                    'success' => false,
                    'message' => 'You do not have permission to view this dashboard tab.',
                ], 403);
            }

            if (! empty($validated['balanced_scorecard_id'])) {
                if ($deny = $this->denyUnlessScorecardAccessible($request->user(), (int) $validated['balanced_scorecard_id'])) {
                    return $deny;
                }
            }

            $defaultPeriod = 'q3-'.date('Y');

            $payload = $aggregator->aggregate(
                $tab,
                $validated['period_scope'] ?? 'quarterly',
                $validated['period'] ?? $defaultPeriod,
                isset($validated['balanced_scorecard_id']) ? (int) $validated['balanced_scorecard_id'] : null,
                $request->user(),
            );

            return response()->json([
                'success' => true,
                'data' => $payload,
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error building dashboard: '.$e->getMessage(),
            ], 500);
        }
    }
}
