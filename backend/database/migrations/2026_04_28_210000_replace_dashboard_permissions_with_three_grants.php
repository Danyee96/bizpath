<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

return new class extends Migration
{
    /**
     * Spatie's Role::findByName() throws if the role row is missing; migrations may run before seeders.
     */
    private static function roleForGuard(string $name, string $guard = 'web'): ?Role
    {
        return Role::query()->where('name', $name)->where('guard_name', $guard)->first();
    }

    /**
     * Replace legacy dashboard permissions with executive / subsidiary / KPI dashboard grants.
     */
    public function up(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        $newDefs = [
            ['name' => 'executive dashboard', 'description' => 'View holding-level executive dashboard', 'category' => 'dashboard'],
            ['name' => 'subsidiary dashboard', 'description' => 'View subsidiary or business unit dashboard', 'category' => 'dashboard'],
            ['name' => 'kpi dashboard', 'description' => 'View KPI-level detail on the dashboard', 'category' => 'dashboard'],
        ];

        foreach ($newDefs as $perm) {
            Permission::firstOrCreate(
                ['name' => $perm['name'], 'guard_name' => 'web'],
                $perm
            );
        }

        $legacyNames = ['access dashboard', 'drill down dashboard', 'customize dashboard'];
        foreach ($legacyNames as $name) {
            $p = Permission::where('name', $name)->where('guard_name', 'web')->first();
            if (! $p) {
                continue;
            }
            DB::table('role_has_permissions')->where('permission_id', $p->id)->delete();
            DB::table('model_has_permissions')->where('permission_id', $p->id)->delete();
            $p->delete();
        }

        $blockedForOsmManager = [
            'view users',
            'create users',
            'edit users',
            'assign roles',
            'delete users',
            'create roles',
            'edit roles',
            'delete roles',
        ];

        $osmManager = self::roleForGuard('OSM Manager');
        if ($osmManager) {
            $osmManager->syncPermissions(Permission::whereNotIn('name', $blockedForOsmManager)->get());
        }

        $give = function (string $roleName, array $permissionNames): void {
            $role = self::roleForGuard($roleName);
            if (! $role || $permissionNames === []) {
                return;
            }
            $role->givePermissionTo(Permission::whereIn('name', $permissionNames)->where('guard_name', 'web')->get());
        };

        $give('OSM Analyst', ['executive dashboard', 'subsidiary dashboard', 'kpi dashboard']);
        $give('System Administrator', ['executive dashboard', 'subsidiary dashboard', 'kpi dashboard']);
        $give('Performance Coordinator', ['subsidiary dashboard', 'kpi dashboard']);
        $give('Data Contributor', ['subsidiary dashboard']);
        $give('Manager Approver', ['subsidiary dashboard', 'kpi dashboard']);
        $give('Viewer Executive', ['executive dashboard', 'subsidiary dashboard']);
        $give('Subsidiary User', ['subsidiary dashboard', 'kpi dashboard']);
        $give('Holding Group User', ['executive dashboard', 'subsidiary dashboard']);

        $superAdmin = self::roleForGuard('Super Admin');
        if ($superAdmin) {
            $superAdmin->syncPermissions(Permission::all());
        }

        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();
    }

    /**
     * Reverse the migrations — restores legacy dashboard permission rows without pivot reassignment.
     */
    public function down(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        foreach (['executive dashboard', 'subsidiary dashboard', 'kpi dashboard'] as $name) {
            $p = Permission::where('name', $name)->where('guard_name', 'web')->first();
            if (! $p) {
                continue;
            }
            DB::table('role_has_permissions')->where('permission_id', $p->id)->delete();
            DB::table('model_has_permissions')->where('permission_id', $p->id)->delete();
            $p->delete();
        }

        $legacyDefs = [
            ['name' => 'access dashboard', 'description' => 'Access main performance dashboard', 'category' => 'dashboard'],
            ['name' => 'drill down dashboard', 'description' => 'Drill into subsidiary dashboards', 'category' => 'dashboard'],
            ['name' => 'customize dashboard', 'description' => 'Personalize dashboard layout', 'category' => 'dashboard'],
        ];

        foreach ($legacyDefs as $perm) {
            Permission::firstOrCreate(
                ['name' => $perm['name'], 'guard_name' => 'web'],
                $perm
            );
        }

        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();
    }
};
