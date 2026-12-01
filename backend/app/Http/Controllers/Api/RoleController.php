<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\Permission;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Auth;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $user = Auth::user();

            // Dropdown format is used when assigning roles / creating users — broader gate.
            if ($request->get('format') === 'simple') {
                if ($deny = $this->denyUnlessCanAny($user, ['view roles', 'assign roles', 'create users'])) {
                    return $deny;
                }
            } elseif ($deny = $this->denyUnlessCan($user, 'view roles')) {
                return $deny;
            }

            // For simple format (dropdowns), we don't need permissions relationship
            $withPermissions = $request->get('format') !== 'simple';
            $query = $withPermissions ? Role::with('permissions') : Role::query();

            // Apply filters
            if ($request->has('status') && $request->status !== '') {
                $query->where('status', $request->status);
            }

            if ($request->has('search') && $request->search !== '') {
                $query->where(function ($q) use ($request) {
                    $q->where('name', 'like', '%' . $request->search . '%')
                      ->orWhere('description', 'like', '%' . $request->search . '%');
                });
            }

            // Apply sorting
            $sortField = $request->get('sort_field', 'created_at');
            $sortDirection = $request->get('sort_direction', 'desc');
            $query->orderBy($sortField, $sortDirection);

            $roles = $query->get();

            // Check if simple format is requested (for dropdowns/selection)
            if ($request->get('format') === 'simple') {
                // Cache simple roles for 5 minutes since they don't change often
                $simpleRoles = Cache::remember('roles.simple', 300, function () use ($query) {
                    return $query->select('id', 'name')->get()->map(function ($role) {
                        return [
                            'id' => $role->id,
                            'name' => $role->name,
                        ];
                    });
                });

                return response()->json([
                    'success' => true,
                    'data' => $simpleRoles,
                    'message' => 'Roles retrieved successfully'
                ]);
            }

            // For full format, we need to load user counts efficiently
            $rolesWithUserCounts = $roles->loadCount('users');

            // Format roles for frontend (full format)
            $formattedRoles = $rolesWithUserCounts->map(function ($role) {
                // Get icon config efficiently
                $iconConfig = $this->getIconConfig($role->name);

                return [
                    'id' => $role->id,
                    'name' => $role->name,
                    'description' => $role->description ?? 'No description provided',
                    'status' => $role->status ?? 'Active',
                    'userCount' => $role->users_count ?? 0, // Use loaded count instead of accessor
                    'createdAt' => $role->formatted_created_at,
                    'icon' => $iconConfig['icon'],
                    'iconColor' => $iconConfig['color'],
                    'iconBg' => $iconConfig['bg'],
                    'permissions' => $role->permissions->map(function ($permission) {
                        return [
                            'name' => $permission->name,
                            'allowed' => true,
                        ];
                    }),
                ];
            });

            return response()->json([
                'success' => true,
                'data' => $formattedRoles,
                'message' => 'Roles retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving roles: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessSuperAdmin(Auth::user())) {
                return $deny;
            }

            $user = Auth::user();
            $projectTypeId = $user->project_type_id ?? 1;

            $validated = $request->validate([
                'name' => 'required|string|max:255|unique:roles,name',
                'description' => 'required|string|max:500',
                'permissions' => 'required|array',
                'permissions.*' => 'exists:permissions,id',
                'status' => 'sometimes|in:Active,Inactive',
            ]);

            DB::beginTransaction();

            // Create the role
            $role = Role::create([
                'name' => $validated['name'],
                'description' => $validated['description'],
                'status' => $validated['status'] ?? 'Active',
                'guard_name' => 'web',
                'project_type_id' => $projectTypeId,
            ]);

            // Assign permissions
            if (!empty($validated['permissions'])) {
                $permissions = Permission::whereIn('id', $validated['permissions'])->get();
                $role->syncPermissions($permissions);
            }

            DB::commit();

            // Load the role with permissions for response
            $role->load('permissions');
            $iconConfig = $role->icon_config;

            return response()->json([
                'success' => true,
                'data' => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'description' => $role->description,
                    'status' => $role->status,
                    'userCount' => $role->user_count,
                    'createdAt' => $role->formatted_created_at,
                    'icon' => $iconConfig['icon'],
                    'iconColor' => $iconConfig['color'],
                    'iconBg' => $iconConfig['bg'],
                    'permissions' => $role->formatted_permissions,
                ],
                'message' => 'Role created successfully'
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error creating role: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, string $id): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'view roles')) {
                return $deny;
            }

            $role = Role::with('permissions')->findOrFail($id);
            $iconConfig = $role->icon_config;

            return response()->json([
                'success' => true,
                'data' => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'description' => $role->description,
                    'status' => $role->status,
                    'userCount' => $role->user_count,
                    'createdAt' => $role->formatted_created_at,
                    'icon' => $iconConfig['icon'],
                    'iconColor' => $iconConfig['color'],
                    'iconBg' => $iconConfig['bg'],
                    'permissions' => $role->formatted_permissions,
                ],
                'message' => 'Role retrieved successfully'
            ]);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Role not found'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving role: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessSuperAdmin(Auth::user())) {
                return $deny;
            }

            $role = Role::findOrFail($id);

            $validated = $request->validate([
                'name' => ['required', 'string', 'max:255', Rule::unique('roles')->ignore($role->id)],
                'description' => 'required|string|max:500',
                'permissions' => 'required|array',
                'permissions.*' => 'exists:permissions,id',
                'status' => 'sometimes|in:Active,Inactive',
            ]);

            DB::beginTransaction();

            // Update the role
            $role->update([
                'name' => $validated['name'],
                'description' => $validated['description'],
                'status' => $validated['status'] ?? $role->status,
            ]);

            // Update permissions
            if (isset($validated['permissions'])) {
                $permissions = Permission::whereIn('id', $validated['permissions'])->get();
                $role->syncPermissions($permissions);
            }

            DB::commit();

            // Load the role with permissions for response
            $role->load('permissions');
            $iconConfig = $role->icon_config;

            return response()->json([
                'success' => true,
                'data' => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'description' => $role->description,
                    'status' => $role->status,
                    'userCount' => $role->user_count,
                    'createdAt' => $role->formatted_created_at,
                    'icon' => $iconConfig['icon'],
                    'iconColor' => $iconConfig['color'],
                    'iconBg' => $iconConfig['bg'],
                    'permissions' => $role->formatted_permissions,
                ],
                'message' => 'Role updated successfully'
            ]);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Role not found'
            ], 404);
        } catch (\Illuminate\Validation\ValidationException $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error updating role: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, string $id): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessSuperAdmin(Auth::user())) {
                return $deny;
            }

            $role = Role::findOrFail($id);

            // Check if role has users assigned
            if ($role->users()->count() > 0) {
                return response()->json([
                    'success' => false,
                    'message' => 'Cannot delete role that has users assigned to it'
                ], 422);
            }

            // Check if it's a system role (prevent deletion of critical roles)
            $systemRoles = ['Admin', 'Super Admin'];
            if (in_array($role->name, $systemRoles)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Cannot delete system role'
                ], 422);
            }

            $role->delete();

            return response()->json([
                'success' => true,
                'message' => 'Role deleted successfully'
            ]);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Role not found'
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting role: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all permissions for role assignment
     */
    public function permissions(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCanAny(Auth::user(), ['view roles', 'edit roles', 'create roles'])) {
                return $deny;
            }

            $user = Auth::user();
            $projectTypeId = $user->project_type_id ?? 1;

            // Filter permissions by project_type_id
            $permissions = Permission::where('project_type_id', $projectTypeId)
                ->orderBy('category')
                ->orderBy('name')
                ->get()
                ->map(function ($permission) {
                    return [
                        'id' => $permission->id,
                        'name' => $permission->name,
                        'description' => $permission->description,
                        'category' => $permission->category,
                        'project_type_id' => $permission->project_type_id,
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $permissions,
                'message' => 'Permissions retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving permissions: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all permissions (for nawa-system - no project_type_id filtering)
     */
    public function allPermissions(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'view roles')) {
                return $deny;
            }

            // Get all permissions without project_type_id filtering
            $permissions = Permission::orderBy('category')
                ->orderBy('name')
                ->get()
                ->map(function ($permission) {
                    return [
                        'id' => $permission->id,
                        'name' => $permission->name,
                        'description' => $permission->description ?? '',
                        'category' => $permission->category ?? 'Other',
                    ];
                });

            return response()->json([
                'success' => true,
                'data' => $permissions,
                'message' => 'Permissions retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving permissions: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get role statistics
     */
    public function statistics(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessCan(Auth::user(), 'view roles')) {
                return $deny;
            }

            $user = Auth::user();
            $projectTypeId = $user->project_type_id ?? 1;

            $totalRoles = Role::where('project_type_id', $projectTypeId)->count();
            $activeUsers = \App\Models\User::where('project_type_id', $projectTypeId)->count();
            $totalPermissions = Permission::where('project_type_id', $projectTypeId)->count();

            return response()->json([
                'success' => true,
                'data' => [
                    'total_roles' => $totalRoles,
                    'active_users' => $activeUsers,
                    'total_permissions' => $totalPermissions,
                ],
                'message' => 'Statistics retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving statistics: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get icon configuration for a role name
     */
    private function getIconConfig($roleName)
    {
        $defaultIcons = [
            'Admin' => [
                'icon' => 'pi pi-shield',
                'color' => 'text-red-600 dark:text-red-400',
                'bg' => 'bg-red-100 dark:bg-red-900/30',
            ],
            'Manager' => [
                'icon' => 'pi pi-user',
                'color' => 'text-blue-600 dark:text-blue-400',
                'bg' => 'bg-blue-100 dark:bg-blue-900/30',
            ],
            'Team Member' => [
                'icon' => 'pi pi-users',
                'color' => 'text-green-600 dark:text-green-400',
                'bg' => 'bg-green-100 dark:bg-green-900/30',
            ],
            'Viewer' => [
                'icon' => 'pi pi-eye',
                'color' => 'text-purple-600 dark:text-purple-400',
                'bg' => 'bg-purple-100 dark:bg-purple-900/30',
            ],
        ];

        return $defaultIcons[$roleName] ?? [
            'icon' => 'pi pi-user',
            'color' => 'text-gray-600 dark:text-gray-400',
            'bg' => 'bg-gray-100 dark:bg-gray-900/30',
        ];
    }
}
