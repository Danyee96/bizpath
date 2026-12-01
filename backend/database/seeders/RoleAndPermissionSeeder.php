<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RoleAndPermissionSeeder extends Seeder
{
    /**
     * Canonical roles: one Laravel role (`roles.name`) per matrix column — slash titles are display aliases only.
     *
     * | roles.name             | Matrix key       | Typical UI title |
     * |------------------------|------------------|------------------|
     * | Super Admin            | super_admin      | Super Admin |
     * | OSM Manager            | osm_mgr          | OSM Manager |
     * | OSM Analyst            | osm_analyst      | OSM Analyst / Performance Coordinator |
     * | System Administrator   | sysadmin         | System Administrator |
     * | Performance Coordinator | coord            | Performance Coordinator / Power User (…) |
     * | Data Contributor       | contributor      | Data Contributor |
     * | Manager Approver       | approver         | Manager / Approver |
     * | Viewer Executive       | viewer           | Viewer / Executive |
     * | Subsidiary User        | subsidiary_user  | Subsidiary User |
     * | Holding Group User     | holding_user     | Holding / Group User |
     *
     * Frontend: see `frontend/src/views/user-management/roleCatalog.js`.
     */
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // ─── Permissions ────────────────────────────────────────────────
        $permissionDefs = [
            // Scorecards
            ['name' => 'view scorecards',    'description' => 'View all BSC scorecards',               'category' => 'scorecards'],
            ['name' => 'create scorecards',  'description' => 'Create new scorecard units',             'category' => 'scorecards'],
            ['name' => 'edit scorecards',    'description' => 'Edit scorecard configuration',           'category' => 'scorecards'],
            ['name' => 'approve scorecards', 'description' => 'Final approval of scorecards',           'category' => 'scorecards'],
            ['name' => 'reopen periods',     'description' => 'Reopen a closed reporting period',       'category' => 'scorecards'],
            ['name' => 'lock reporting periods', 'description' => 'Lock KPI reporting periods at entity level', 'category' => 'scorecards'],
            ['name' => 'delete scorecards',  'description' => 'Delete scorecard records',               'category' => 'scorecards'],
            // KPI Management
            ['name' => 'view kpis',             'description' => 'View KPI definitions and values',                'category' => 'kpi_management'],
            ['name' => 'enter kpi actuals',      'description' => 'Enter actual KPI measurement values',           'category' => 'kpi_management'],
            ['name' => 'upload kpi attachments', 'description' => 'Upload supporting documents for KPI measurements', 'category' => 'kpi_management'],
            ['name' => 'create kpis',            'description' => 'Define new KPI measures',                       'category' => 'kpi_management'],
            ['name' => 'edit kpis',              'description' => 'Modify existing KPI definitions (name, weight, targets, type, frequency)', 'category' => 'kpi_management'],
            ['name' => 'upload bulk kpi',        'description' => 'Bulk import KPI data via file',                 'category' => 'kpi_management'],
            ['name' => 'add commentary',         'description' => 'Add notes/comments to KPIs',                    'category' => 'kpi_management'],
            ['name' => 'manage action plans',    'description' => 'Create, edit, and submit BSC action plans',     'category' => 'kpi_management'],
            // Reports & Analytics
            ['name' => 'view reports',       'description' => 'Access all generated reports',           'category' => 'reporting'],
            ['name' => 'export reports',     'description' => 'Download/export reports as PDF/XLS',     'category' => 'reporting'],
            ['name' => 'generate reports',   'description' => 'Create new performance reports',         'category' => 'reporting'],
            ['name' => 'view analytics',     'description' => 'Access analytics dashboards',            'category' => 'reporting'],
            // User Management
            ['name' => 'view users',         'description' => 'See list of system users',               'category' => 'user_management'],
            ['name' => 'create users',       'description' => 'Add new system users',                   'category' => 'user_management'],
            ['name' => 'edit users',         'description' => 'Modify user account details',            'category' => 'user_management'],
            ['name' => 'assign roles',       'description' => 'Assign or change user roles',            'category' => 'user_management'],
            ['name' => 'delete users',       'description' => 'Remove users from the system',           'category' => 'user_management'],
            // Role Management
            ['name' => 'view roles',         'description' => 'View roles and permissions',             'category' => 'role_management'],
            ['name' => 'create roles',       'description' => 'Create new roles',                       'category' => 'role_management'],
            ['name' => 'edit roles',         'description' => 'Edit existing roles',                    'category' => 'role_management'],
            ['name' => 'delete roles',       'description' => 'Delete roles',                           'category' => 'role_management'],
            // System Configuration
            ['name' => 'org hierarchy setup',   'description' => 'Configure organization structure',   'category' => 'system_config'],
            ['name' => 'integration settings',  'description' => 'Manage API and data integrations',   'category' => 'system_config'],
            ['name' => 'system settings',       'description' => 'Global system configuration',        'category' => 'system_config'],
            ['name' => 'view audit logs',        'description' => 'View system audit trail',            'category' => 'system_config'],
            // Dashboard — granular views (routes/API accept users with any one)
            ['name' => 'executive dashboard', 'description' => 'View holding-level executive dashboard', 'category' => 'dashboard'],
            ['name' => 'subsidiary dashboard', 'description' => 'View subsidiary or business unit dashboard', 'category' => 'dashboard'],
            ['name' => 'kpi dashboard', 'description' => 'View KPI-level detail on the dashboard', 'category' => 'dashboard'],
        ];

        foreach ($permissionDefs as $perm) {
            Permission::firstOrCreate(
                ['name' => $perm['name'], 'guard_name' => 'web'],
                $perm
            );
        }

        // ─── Roles ──────────────────────────────────────────────────────
        $osmManager = Role::firstOrCreate(
            ['name' => 'OSM Manager', 'guard_name' => 'web'],
            ['description' => 'Highest authority for performance reporting', 'status' => 'Active', 'type' => 'system']
        );
        $osmAnalyst = Role::firstOrCreate(
            ['name' => 'OSM Analyst', 'guard_name' => 'web'],
            ['description' => 'OSM Analyst / Performance Coordinator — prepares data and manages reporting workflow', 'status' => 'Active', 'type' => 'system']
        );
        $sysAdmin = Role::firstOrCreate(
            ['name' => 'System Administrator', 'guard_name' => 'web'],
            ['description' => 'Full system configuration authority', 'status' => 'Active', 'type' => 'system']
        );
        $coordinator = Role::firstOrCreate(
            ['name' => 'Performance Coordinator', 'guard_name' => 'web'],
            ['description' => 'Performance Coordinator / Power User (BU/SU/Subsidiary) — entity scorecard; commentary and action plans; own entity only', 'status' => 'Active', 'type' => 'custom']
        );

        /** Same submission/edit bundle as Performance Coordinator; no `approve scorecards` (workflow submitters). */
        $powerUser = Role::firstOrCreate(
            ['name' => 'Power User (BU/SU/Subsidiary)', 'guard_name' => 'web'],
            ['description' => 'Power User (BU/SU/Subsidiary) — same operational permissions as Performance Coordinator; submits for approval to OSM Manager / System Administrator / Super Admin.', 'status' => 'Active', 'type' => 'custom']
        );
        $contributor = Role::firstOrCreate(
            ['name' => 'Data Contributor', 'guard_name' => 'web'],
            ['description' => 'Responsible for entering KPI actual data only', 'status' => 'Active', 'type' => 'custom']
        );
        $approver = Role::firstOrCreate(
            ['name' => 'Manager Approver', 'guard_name' => 'web'],
            ['description' => 'Manager / Approver — reviews KPI data; approve/reject submissions; lock reporting periods', 'status' => 'Active', 'type' => 'custom']
        );
        $viewer = Role::firstOrCreate(
            ['name' => 'Viewer Executive', 'guard_name' => 'web'],
            ['description' => 'Viewer / Executive — dashboards and exports; read-only', 'status' => 'Active', 'type' => 'custom']
        );
        $subsidiaryUser = Role::firstOrCreate(
            ['name' => 'Subsidiary User', 'guard_name' => 'web'],
            ['description' => 'Limited access to one subsidiary only', 'status' => 'Active', 'type' => 'custom']
        );
        $groupUser = Role::firstOrCreate(
            ['name' => 'Holding Group User', 'guard_name' => 'web'],
            ['description' => 'Holding / Group User — consolidated dashboards; drill-down to subsidiaries', 'status' => 'Active', 'type' => 'custom']
        );

        // ─── Assign Permissions to Roles ────────────────────────────────
        // OSM Manager is intentionally excluded from IAM CRUD (`blocked…`). Matches Settings→Users API (IAM-only roles)
        // and `frontend/src/views/user-management/permissionsMatrix.js` (no View Users / Assign Roles for osm_mgr).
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
        $osmManager->syncPermissions(Permission::whereNotIn('name', $blockedForOsmManager)->get());

        $osmAnalyst->givePermissionTo([
            'view scorecards', 'create scorecards', 'edit scorecards',
            'view kpis', 'enter kpi actuals', 'upload kpi attachments', 'create kpis', 'edit kpis', 'upload bulk kpi', 'add commentary', 'manage action plans',
            'view reports', 'export reports', 'generate reports', 'view analytics',
            'executive dashboard', 'subsidiary dashboard', 'kpi dashboard',
        ]);

        // System Administrator: IAM + configuration + operational oversight (incl. BSC approve/reject).
        // Previously missing scorecards/KPI/reporting caused admins (sysadmin@…) to lack approve UI/API gates.
        // Role / permission catalog mutations are Super Admin only (RoleController / PermissionController).
        $sysAdmin->givePermissionTo([
            'view users', 'create users', 'edit users', 'assign roles', 'delete users',
            'view roles',
            'org hierarchy setup', 'integration settings', 'system settings', 'view audit logs',
            'view scorecards', 'create scorecards', 'edit scorecards', 'approve scorecards', 'delete scorecards',
            'reopen periods', 'lock reporting periods',
            'view kpis', 'enter kpi actuals', 'upload kpi attachments', 'create kpis', 'edit kpis', 'upload bulk kpi', 'add commentary', 'manage action plans',
            'view reports', 'export reports', 'generate reports', 'view analytics',
            'executive dashboard', 'subsidiary dashboard', 'kpi dashboard',
        ]);

        // Submission roles (no approve scorecards): entity users submit objectives/KPIs/measurements/action plans for approval.
        // Approver roles: OSM Manager (full sync minus IAM), System Administrator, Manager Approver, Super Admin — all have `approve scorecards`.
        $coordinatorSubmissionBundle = [
            'view scorecards', 'edit scorecards',
            // Performance Coordinator / Power User:
            //   - Edits KPI DEFINITIONS (name, weight, targets, type, frequency) — create kpis / edit kpis
            //   - Creates and manages ACTION PLANS — manage action plans
            //   - Does NOT enter individual measurement actuals (that is the Contributor's job)
            'view kpis', 'create kpis', 'edit kpis', 'upload bulk kpi', 'add commentary',
            'manage action plans',
            'view reports', 'generate reports',
            'subsidiary dashboard', 'kpi dashboard',
        ];
        $coordinator->syncPermissions(Permission::whereIn('name', $coordinatorSubmissionBundle)->get());
        $powerUser->syncPermissions(Permission::whereIn('name', $coordinatorSubmissionBundle)->get());

        $contributor->syncPermissions(Permission::whereIn('name', [
            'view scorecards',
            // Data Contributor:
            //   - Enters KPI ACTUAL values (measurements) per reporting frequency
            //   - Uploads supporting documents for measurements
            //   - CANNOT edit KPI definitions or manage action plans
            'view kpis', 'enter kpi actuals', 'upload kpi attachments', 'upload bulk kpi',
            'subsidiary dashboard',
        ])->get());

        $approver->givePermissionTo([
            'view scorecards', 'approve scorecards',
            'view kpis', 'enter kpi actuals', 'add commentary',
            'view reports',
            'subsidiary dashboard', 'kpi dashboard',
            'lock reporting periods',
        ]);

        $viewer->givePermissionTo([
            'view scorecards',
            'view kpis',
            'view reports', 'export reports', 'view analytics',
            'executive dashboard', 'subsidiary dashboard',
        ]);

        $subsidiaryUser->givePermissionTo([
            'view scorecards',
            'view kpis',
            'subsidiary dashboard', 'kpi dashboard',
        ]);

        $groupUser->givePermissionTo([
            'view scorecards',
            'view kpis',
            'view reports', 'view analytics',
            'executive dashboard', 'subsidiary dashboard',
        ]);

        // ─── Users per Role ─────────────────────────────────────────────
        $usersData = [
            [
                'role'       => 'OSM Manager',
                'first_name' => 'Omar',
                'last_name'  => 'Al-Mansouri',
                'username'   => 'osm_mgr',
                'email'      => 'manager@bizpath.org',
                'phone'      => '0501000001',
            ],
            [
                'role'       => 'OSM Analyst',
                'first_name' => 'Layla',
                'last_name'  => 'Al-Rashidi',
                'username'   => 'osm_analyst',
                'email'      => 'analyst@bizpath.org',
                'phone'      => '0501000002',
            ],
            [
                'role'       => 'System Administrator',
                'first_name' => 'Khalid',
                'last_name'  => 'Al-Harbi',
                'username'   => 'sysadmin',
                'email'      => 'sysadmin@bizpath.org',
                'phone'      => '0501000003',
            ],
            [
                'role'       => 'Performance Coordinator',
                'first_name' => 'Sara',
                'last_name'  => 'Al-Zahrani',
                'username'   => 'bu_coord_01',
                'email'      => 'coordinator@bizpath.org',
                'phone'      => '0501000004',
            ],
            [
                'role'       => 'Data Contributor',
                'first_name' => 'Fahad',
                'last_name'  => 'Al-Otaibi',
                'username'   => 'data_cont_01',
                'email'      => 'contributor@bizpath.org',
                'phone'      => '0501000005',
            ],
            [
                'role'       => 'Manager Approver',
                'first_name' => 'Nora',
                'last_name'  => 'Al-Ghamdi',
                'username'   => 'bu_mgr_01',
                'email'      => 'approver@bizpath.org',
                'phone'      => '0501000006',
            ],
            [
                'role'       => 'Viewer Executive',
                'first_name' => 'Abdullah',
                'last_name'  => 'Al-Qahtani',
                'username'   => 'exec_view',
                'email'      => 'executive@bizpath.org',
                'phone'      => '0501000007',
            ],
            [
                'role'       => 'Subsidiary User',
                'first_name' => 'Reem',
                'last_name'  => 'Al-Shehri',
                'username'   => 'sub_user_01',
                'email'      => 'subsidiary@bizpath.org',
                'phone'      => '0501000008',
            ],
            [
                'role'       => 'Holding Group User',
                'first_name' => 'Turki',
                'last_name'  => 'Al-Dossari',
                'username'   => 'group_user',
                'email'      => 'groupuser@bizpath.org',
                'phone'      => '0501000009',
            ],
        ];

        foreach ($usersData as $data) {
            $user = User::firstOrCreate(
                ['email' => $data['email']],
                [
                    'first_name'        => $data['first_name'],
                    'last_name'         => $data['last_name'],
                    'username'          => $data['username'],
                    'phone'             => $data['phone'],
                    'password'          => Hash::make('bizpath123'),
                    'status'            => 'active',
                    'email_verified_at' => now(),
                ]
            );
            $user->syncRoles([$data['role']]);
        }

        // Super Admin
        $superAdmin = Role::firstOrCreate(
            ['name' => 'Super Admin', 'guard_name' => 'web'],
            ['description' => 'Highest level administrator with unrestricted access', 'status' => 'Active', 'type' => 'system']
        );
        $superAdmin->givePermissionTo(Permission::all());

        $superAdminUser = User::firstOrCreate(
            ['email' => 'admin@bizpath.org'],
            [
                'first_name'        => 'BizPath',
                'last_name'         => 'Admin',
                'username'          => 'bizpath',
                'phone'             => '0501234567',
                'password'          => Hash::make('bizpath123'),
                'status'            => 'active',
                'email_verified_at' => now(),
            ]
        );
        $superAdminUser->syncRoles(['Super Admin']);

        $this->command->info('✅ Roles, permissions, and users seeded successfully!');
        $this->command->newLine();
        $this->command->table(
            ['Role', 'Email', 'Password'],
            array_merge(
                [['Super Admin', 'admin@bizpath.org', 'bizpath123']],
                array_map(fn($u) => [$u['role'], $u['email'], 'bizpath123'], $usersData)
            )
        );
    }
}

