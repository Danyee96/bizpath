<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\HomeAggregationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    /**
     * GET /api/home — profile, welcome metrics, summary stats, tasks, alerts (BSC-derived).
     */
    public function index(Request $request, HomeAggregationService $home): JsonResponse
    {
        try {
            $user = $request->user();
            $user->loadMissing(['roles']);

            if ($deny = $this->denyUnlessCanAny($user, ['executive dashboard', 'subsidiary dashboard', 'kpi dashboard'])) {
                return $deny;
            }

            return response()->json([
                'success' => true,
                'data' => $home->build($user),
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => 'Unable to load home data: '.$e->getMessage(),
            ], 500);
        }
    }
}
