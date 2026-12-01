<?php

namespace App\Http\Controllers\Concerns;

use App\Models\User;
use Illuminate\Http\JsonResponse;

trait AuthorizesSpatiePermissions
{
    protected function denyUnlessCan(?User $user, string $permission): ?JsonResponse
    {
        if (! $user || ! $user->can($permission)) {
            return response()->json([
                'success' => false,
                'message' => 'You do not have permission to perform this action.',
            ], 403);
        }

        return null;
    }

    /**
     * @param  array<int, string>  $permissions
     */
    protected function denyUnlessCanAny(?User $user, array $permissions): ?JsonResponse
    {
        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'You do not have permission to perform this action.',
            ], 403);
        }

        foreach ($permissions as $p) {
            if ($user->can($p)) {
                return null;
            }
        }

        return response()->json([
            'success' => false,
            'message' => 'You do not have permission to perform this action.',
        ], 403);
    }

    /** Settings → Users API — Super Admin or System Administrator only. */
    protected function denyUnlessUsersIam(?User $user): ?JsonResponse
    {
        if (! $user || ! $user->hasAnyRole(['Super Admin', 'System Administrator'])) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden.',
            ], 403);
        }

        return null;
    }

    /** Mutations to the role catalog (create/update/delete roles). */
    protected function denyUnlessSuperAdmin(?User $user): ?JsonResponse
    {
        if (! $user || ! $user->hasRole('Super Admin')) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden.',
            ], 403);
        }

        return null;
    }

    /** Settings → Permissions catalog API — Super Admin or System Administrator (not OSM Manager). */
    protected function denyUnlessPermissionsCatalogViewer(?User $user): ?JsonResponse
    {
        if (! $user || ! $user->hasAnyRole(['Super Admin', 'System Administrator'])) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden.',
            ], 403);
        }

        return null;
    }
}
