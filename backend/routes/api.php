<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\RoleController;
use App\Http\Controllers\Api\PermissionController;
use App\Http\Controllers\Api\BalancedScorecardController;
use App\Http\Controllers\Api\BscObjectiveController;
use App\Http\Controllers\Api\BscKpiController;
use App\Http\Controllers\Api\BscKpiAttachmentController;
use App\Http\Controllers\Api\BscActionPlanController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\HomeController;
use App\Http\Controllers\Api\InAppNotificationController;
use App\Http\Controllers\Api\InquiryController;
use App\Http\Controllers\Api\CalWebhookController;

// Public routes
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
});

// Consultation requests from the public BizPath website (5 per minute per IP)
Route::post('/inquiries', [InquiryController::class, 'store'])->middleware('throttle:5,1');
Route::post('/webhooks/cal', CalWebhookController::class)->middleware('throttle:60,1');

// Protected routes
Route::middleware(['auth:sanctum'])->group(function () {
    // Auth routes
    Route::prefix('auth')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/change-password', [AuthController::class, 'changePassword']);
    });

    // User Management Routes
    Route::apiResource('users', UserController::class);
    Route::get('get-users/{id}', [UserController::class, 'get_user_by_id']);
    Route::post('users/{id}/reset-password', [UserController::class, 'resetPassword']);
    Route::get('users-managers', [UserController::class, 'managers']);
    Route::get('users-all', [UserController::class, 'allUsersForDropdown']);

    // Role & Permission Management Routes
    Route::apiResource('roles', RoleController::class);
    Route::get('roles-permissions', [RoleController::class, 'allPermissions']);
    Route::get('roles-statistics', [RoleController::class, 'statistics']);

    // Permission Management Routes
    Route::apiResource('permissions', PermissionController::class);

    Route::get('dashboard', [DashboardController::class, 'index']);
    Route::get('home', [HomeController::class, 'index']);

    Route::get('notifications/summary', [InAppNotificationController::class, 'summary']);
    Route::get('notifications', [InAppNotificationController::class, 'index']);
    Route::post('notifications/read-all', [InAppNotificationController::class, 'markAllRead']);
    Route::post('notifications/{id}/read', [InAppNotificationController::class, 'markRead']);
    Route::post('notifications/{id}/archive', [InAppNotificationController::class, 'archive']);

    // Balanced Scorecard Routes (SAIP-style approval: submit / approve / reject)
    Route::get('balanced-scorecards/parent-options', [BalancedScorecardController::class, 'parentOptions']);
    Route::post('balanced-scorecards/{id}/submit', [BalancedScorecardController::class, 'submit']);
    Route::post('balanced-scorecards/{id}/approve', [BalancedScorecardController::class, 'approve']);
    Route::post('balanced-scorecards/{id}/reject', [BalancedScorecardController::class, 'reject']);
    Route::apiResource('balanced-scorecards', BalancedScorecardController::class);

    // BSC Objectives (approval workflow — register before apiResource)
    Route::post('bsc-objectives/{bsc_objective}/submit', [BscObjectiveController::class, 'submit']);
    Route::post('bsc-objectives/{bsc_objective}/approve', [BscObjectiveController::class, 'approve']);
    Route::post('bsc-objectives/{bsc_objective}/reject', [BscObjectiveController::class, 'reject']);
    Route::apiResource('bsc-objectives', BscObjectiveController::class);

    // BSC KPIs — definition + measurements workflows
    Route::post('bsc-kpis/{bsc_kpi}/submit', [BscKpiController::class, 'submit']);
    Route::post('bsc-kpis/{bsc_kpi}/approve', [BscKpiController::class, 'approve']);
    Route::post('bsc-kpis/{bsc_kpi}/reject', [BscKpiController::class, 'reject']);
    Route::post('bsc-kpis/{bsc_kpi}/submit-measurements', [BscKpiController::class, 'submitMeasurements']);
    Route::post('bsc-kpis/{bsc_kpi}/approve-measurements', [BscKpiController::class, 'approveMeasurements']);
    Route::post('bsc-kpis/{bsc_kpi}/reject-measurements', [BscKpiController::class, 'rejectMeasurements']);
    Route::get('bsc-kpis/{bsc_kpi}/performance-detail', [BscKpiController::class, 'performanceDetail']);
    Route::get('bsc-kpis/{bsc_kpi}/attachments', [BscKpiAttachmentController::class, 'index']);
    Route::post('bsc-kpis/{bsc_kpi}/attachments', [BscKpiAttachmentController::class, 'store']);
    Route::delete('bsc-kpis/{bsc_kpi}/attachments/{attachment}', [BscKpiAttachmentController::class, 'destroy']);
    Route::apiResource('bsc-kpis', BscKpiController::class);

    // BSC Action Plans — approval workflow
    Route::post('bsc-action-plans/{bsc_action_plan}/submit', [BscActionPlanController::class, 'submit']);
    Route::post('bsc-action-plans/{bsc_action_plan}/approve', [BscActionPlanController::class, 'approve']);
    Route::post('bsc-action-plans/{bsc_action_plan}/reject', [BscActionPlanController::class, 'reject']);
    Route::apiResource('bsc-action-plans', BscActionPlanController::class);
});
