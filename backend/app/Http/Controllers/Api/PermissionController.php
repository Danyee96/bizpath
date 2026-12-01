<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;

class PermissionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessPermissionsCatalogViewer($request->user())) {
                return $deny;
            }

            $query = Permission::query();

            // Apply filters
            if ($request->has('category') && $request->category !== '') {
                $query->where('category', $request->category);
            }

            if ($request->has('search') && $request->search !== '') {
                $query->where(function ($q) use ($request) {
                    $q->where('name', 'like', '%' . $request->search . '%')
                      ->orWhere('description', 'like', '%' . $request->search . '%');
                });
            }

            // Apply sorting
            $sortField = $request->get('sort_field', 'name');
            $sortDirection = $request->get('sort_direction', 'asc');
            $query->orderBy($sortField, $sortDirection);

            $permissions = $query->get();

            return response()->json([
                'success' => true,
                'data' => $permissions,
                'message' => 'Permissions retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            \Log::error('Error fetching permissions: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve permissions',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessSuperAdmin($request->user())) {
                return $deny;
            }

            $validated = $request->validate([
                'name' => [
                    'required',
                    'string',
                    'min:3',
                    'max:50',
                    'unique:permissions,name'
                ]
            ], [
                'name.required' => 'Permission name is required',
                'name.min' => 'Permission name must be at least 3 characters',
                'name.max' => 'Permission name cannot exceed 50 characters',
                'name.unique' => 'This permission name already exists'
            ]);

            DB::beginTransaction();

            $permission = Permission::create([
                'name' => $validated['name'],
                'guard_name' => 'web'
            ]);

            DB::commit();

            // Clear permissions cache
            Cache::forget('permissions.all');

            return response()->json([
                'success' => true,
                'data' => $permission,
                'message' => 'Permission created successfully'
            ], 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error creating permission: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to create permission',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, string $id): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessPermissionsCatalogViewer($request->user())) {
                return $deny;
            }

            $permission = Permission::findOrFail($id);

            return response()->json([
                'success' => true,
                'data' => $permission,
                'message' => 'Permission retrieved successfully'
            ], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Permission not found'
            ], 404);
        } catch (\Exception $e) {
            \Log::error('Error fetching permission: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve permission',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessSuperAdmin($request->user())) {
                return $deny;
            }

            $permission = Permission::findOrFail($id);

            $validated = $request->validate([
                'name' => [
                    'required',
                    'string',
                    'min:3',
                    'max:50',
                    'regex:/^[a-z0-9_]+$/',
                    Rule::unique('permissions', 'name')->ignore($permission->id)
                ],
                'category' => 'nullable|string|max:100',
                'description' => 'nullable|string|max:255'
            ], [
                'name.required' => 'Permission name is required',
                'name.min' => 'Permission name must be at least 3 characters',
                'name.max' => 'Permission name must not exceed 50 characters',
                'name.regex' => 'Permission name must contain only lowercase letters, numbers, and underscores',
                'name.unique' => 'This permission name already exists'
            ]);

            DB::beginTransaction();

            $permission->update([
                'name' => $validated['name'],
                'category' => $validated['category'] ?? null,
                'description' => $validated['description'] ?? null
            ]);

            DB::commit();

            // Clear permissions cache
            Cache::forget('permissions.all');

            return response()->json([
                'success' => true,
                'data' => $permission,
                'message' => 'Permission updated successfully'
            ], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Permission not found'
            ], 404);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error updating permission: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to update permission',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, string $id): JsonResponse
    {
        try {
            if ($deny = $this->denyUnlessSuperAdmin($request->user())) {
                return $deny;
            }

            $permission = Permission::findOrFail($id);

            // Check if permission is assigned to any roles
            $rolesCount = $permission->roles()->count();

            if ($rolesCount > 0) {
                return response()->json([
                    'success' => false,
                    'message' => "Cannot delete permission. It is assigned to {$rolesCount} role(s)."
                ], 400);
            }

            DB::beginTransaction();

            $permission->delete();

            DB::commit();

            // Clear permissions cache
            Cache::forget('permissions.all');

            return response()->json([
                'success' => true,
                'message' => 'Permission deleted successfully'
            ], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Permission not found'
            ], 404);
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error deleting permission: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete permission',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
