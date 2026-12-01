<?php

namespace App\Http\Controllers\Concerns;

use App\Models\User;
use App\Services\UserDataScopeService;
use Illuminate\Http\JsonResponse;

trait AuthorizesUserDataScope
{
    protected function denyUnlessScorecardAccessible(?User $user, int $balancedScorecardId): ?JsonResponse
    {
        if (! $user) {
            return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
        }

        $svc = app(UserDataScopeService::class);
        if (! $svc->ensureBalancedScorecardAccessible($user, $balancedScorecardId)) {
            return response()->json([
                'success' => false,
                'message' => 'You do not have access to this balanced scorecard unit.',
            ], 403);
        }

        return null;
    }
}
