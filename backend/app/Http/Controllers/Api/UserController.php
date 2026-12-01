<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\UserDataScopeService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Log;
use Auth;

class UserController extends Controller
{
    /**
     * Display a listing of users with pagination and search
     */
    public function index(Request $request)
    {
        try {
            if ($deny = $this->denyUnlessUsersIam($request->user())) {
                return $deny;
            }
            if ($deny = $this->denyUnlessCan($request->user(), 'view users')) {
                return $deny;
            }

            $perPage = $request->get('per_page', 10);
            $search = $request->get('search');
            $role = $request->get('role');
            $status = $request->get('status');

            $actor = $request->user();
            $actor->loadMissing('roles');

            $scopeSvc = app(UserDataScopeService::class);

            $query = User::with(['roles', 'permissions']);

            if (! $scopeSvc->hasUnrestrictedDataAccess($actor)) {
                $query->where('id', $actor->id);
            }

            // Search functionality
            if ($search) {
                $query->where(function($q) use ($search) {
                    $q->where('first_name', 'like', "%{$search}%")
                      ->orWhere('last_name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
                });
            }

            // Filter by role
            if ($role) {
                $query->whereHas('roles', function($q) use ($role) {
                    $q->where('name', $role);
                });
            }

            // Filter by status
            if ($status) {
                $query->where('status', $status);
            }

            $users = $query->orderBy('created_at', 'desc')->get();

            $statistics = $scopeSvc->hasUnrestrictedDataAccess($actor)
                ? [
                    'total_users' => User::count(),
                    'active_users' => User::where('status', 'active')->count(),
                    'inactive_users' => User::where('status', 'inactive')->count(),
                ]
                : [
                    'total_users' => 1,
                    'active_users' => $actor->status === 'active' ? 1 : 0,
                    'inactive_users' => $actor->status !== 'active' ? 1 : 0,
                ];

            return response()->json([
                'success' => true,
                'data' => $users,
                'statistics' => $statistics,
                'message' => 'Users retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve users',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created user in storage
     */
    public function store(Request $request)
    {
        try {
            if ($deny = $this->denyUnlessUsersIam($request->user())) {
                return $deny;
            }
            if ($deny = $this->denyUnlessCan($request->user(), 'create users')) {
                return $deny;
            }
            if ($deny = $this->denyUnlessCan($request->user(), 'assign roles')) {
                return $deny;
            }

            $validator = Validator::make($request->all(), [
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'username' => 'sometimes|string|max:255|unique:users',
                'email' => 'required|string|email|max:255|unique:users',
                'phone' => 'required|string|regex:/^[\+]?[0-9\s\-\(\)]{7,20}$/',
                'password' => 'required|string|min:8',
                'role' => 'required|string|exists:roles,name',
                'status' => 'sometimes|string|in:active,inactive',
                'balanced_scorecard_unit_id' => 'nullable|integer|exists:balanced_scorecards,id',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation errors',
                    'errors' => $validator->errors()
                ], 422);
            }

            DB::beginTransaction();

            // Generate unique username if not provided
            $username = $request->username;
            if (!$username) {
                $baseUsername = strtolower($request->first_name . $request->last_name);
                $baseUsername = preg_replace('/[^a-z0-9]/', '', $baseUsername); // Remove special characters
                $username = $baseUsername;
                $counter = 1;

                // Ensure username is unique
                while (User::where('username', $username)->exists()) {
                    $username = $baseUsername . $counter;
                    $counter++;
                }
            }

            $user = User::create([
                'first_name' => $request->first_name,
                'last_name' => $request->last_name,
                'username' => $username,
                'email' => $request->email,
                'phone' => $request->phone,
                'password' => Hash::make($request->password),
                'status' => $request->get('status', 'active'),
                'email_verified_at' => now(),
                'balanced_scorecard_unit_id' => $request->balanced_scorecard_unit_id,
            ]);

            // Assign role
            $role = Role::where('name', $request->role)->first();
            if ($role) {
                $user->assignRole($role);
            }

            // Load relationships for response
            $user->load(['roles', 'permissions']);

            DB::commit();

            return response()->json([
                'success' => true,
                'data' => $user,
                'message' => 'User created successfully'
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to create user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified user
     */
    public function show(Request $request, string $id)
    {
        try {
            if ($deny = $this->denyUnlessUsersIam($request->user())) {
                return $deny;
            }
            if ($deny = $this->denyUnlessCan($request->user(), 'view users')) {
                return $deny;
            }

            $user = User::with(['roles', 'permissions'])->findOrFail($id);

            $scopeSvc = app(UserDataScopeService::class);
            if (! $scopeSvc->hasUnrestrictedDataAccess($request->user()) && (int) $user->id !== (int) $request->user()->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Forbidden',
                ], 403);
            }

            return response()->json([
                'success' => true,
                'data' => $user,
                'message' => 'User retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'User not found',
                'error' => $e->getMessage()
            ], 404);
        }
    }

    /**
     * Update the specified user in storage
     */
    public function update(Request $request, string $id)
    {
        try {
            if ($deny = $this->denyUnlessUsersIam($request->user())) {
                return $deny;
            }
            if ($deny = $this->denyUnlessCan($request->user(), 'edit users')) {
                return $deny;
            }

            $user = User::findOrFail($id);

            if ($request->has('role') && ($deny = $this->denyUnlessCan($request->user(), 'assign roles'))) {
                return $deny;
            }

            $validator = Validator::make($request->all(), [
                'first_name' => 'sometimes|required|string|max:255',
                'last_name' => 'sometimes|required|string|max:255',
                'username' => 'sometimes|string|max:255|unique:users,username,' . $id,
                'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $id,
                'phone' => 'sometimes|required|string|regex:/^[\+]?[0-9\s\-\(\)]{7,20}$/',
                'role' => 'sometimes|required|string|exists:roles,name',
                'status' => 'sometimes|string|in:active,inactive',
                'balanced_scorecard_unit_id' => 'nullable|integer|exists:balanced_scorecards,id',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation errors',
                    'errors' => $validator->errors()
                ], 422);
            }

            DB::beginTransaction();

            $user->update($request->only([
                'first_name', 'last_name', 'username', 'email', 'phone', 'status', 'balanced_scorecard_unit_id',
            ]));

            // Update role if provided
            if ($request->has('role')) {
                $role = Role::where('name', $request->role)->first();
                if ($role) {
                    $user->syncRoles([$role]);
                }
            }

            // Load relationships for response
            $user->load(['roles', 'permissions']);

            DB::commit();

            return response()->json([
                'success' => true,
                'data' => $user,
                'message' => 'User updated successfully'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to update user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified user from storage
     */
    public function destroy(Request $request, string $id)
    {
        try {
            if ($deny = $this->denyUnlessUsersIam($request->user())) {
                return $deny;
            }
            if ($deny = $this->denyUnlessCan($request->user(), 'delete users')) {
                return $deny;
            }

            $user = User::findOrFail($id);

            // Prevent deletion of current user
            if ($user->id === auth()->id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'You cannot delete your own account'
                ], 403);
            }

            $user->delete();

            return response()->json([
                'success' => true,
                'message' => 'User deleted successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Reset user password
     */
    public function resetPassword(Request $request, string $id)
    {
        try {
            if ($deny = $this->denyUnlessUsersIam($request->user())) {
                return $deny;
            }
            if ($deny = $this->denyUnlessCan($request->user(), 'edit users')) {
                return $deny;
            }

            $user = User::findOrFail($id);

            // Generate new temporary password
            $tempPassword = Str::random(12);

            $user->update([
                'password' => Hash::make($tempPassword),
                'password_reset_required' => true
            ]);

            // In production, send email with temp password
            // Mail::to($user->email)->send(new PasswordResetMail($tempPassword));

            return response()->json([
                'success' => true,
                'message' => 'Password reset successfully. Temporary password sent to user.',
                'temp_password' => $tempPassword // Remove this in production
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to reset password',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get users with manager role for dropdowns
     */
    public function managers(Request $request)
    {
        try {
            if ($deny = $this->denyUnlessCanAny($request->user(), ['view users', 'create users', 'assign roles'])) {
                return $deny;
            }

            $managers = User::whereHas('roles', function ($query) {
                $query->whereIn('name', ['Manager Approver', 'OSM Manager', 'System Administrator', 'Super Admin']);
            })->select('id', 'first_name', 'last_name', 'email')
            ->get()
            ->map(function($user) {
                return [
                    'id' => $user->id,
                    'label' => $user->first_name . ' ' . $user->last_name,
                    'value' => $user->first_name . ' ' . $user->last_name,
                    'email' => $user->email
                ];
            });

            return response()->json([
                'success' => true,
                'data' => $managers,
                'message' => 'Managers retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch managers',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get all users for dropdowns (all roles)
     */
    public function allUsersForDropdown(Request $request)
    {
        try {
            if ($deny = $this->denyUnlessCanAny($request->user(), ['view users', 'assign roles', 'create users'])) {
                return $deny;
            }

            $users = User::with('roles:id,name')
                ->select('id', 'first_name', 'last_name', 'email', 'phone_formatted')
                ->get()
                ->map(function($user) {
                return [
                    'id' => $user->id,
                    'label' => $user->first_name . ' ' . $user->last_name,
                    'value' => $user->id,
                    'email' => $user->email,
                    'position' => $user->roles->first() ? $user->roles->first()->name : 'No Role',
                    'phone' => $user->phone_formatted,
                ];
            });

            return response()->json([
                'success' => true,
                'data' => $users,
                'message' => 'Users retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch users',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get user by ID
     */
    public function get_user_by_id(Request $request, string $id)
    {
        try {
            if ($deny = $this->denyUnlessCan($request->user(), 'view users')) {
                return $deny;
            }

            $user = User::with(['roles', 'permissions'])->findOrFail($id);
            Log::info('Retrieved user: ', ['user' => $user]);

            return response()->json([
                'success' => true,
                'data' => $user,
                'message' => 'User retrieved successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'User not found',
                'error' => $e->getMessage()
            ], 404);
        }
    }
}

