<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Mirrors SAIP strategic_plans approval cycle:
 * draft → pending → approved | rejected (same shape as saip-system StrategicPlan).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('balanced_scorecards', function (Blueprint $table) {
            $table->foreignId('created_by')->nullable()->after('parent_id')->constrained('users')->nullOnDelete();

            $table->string('status', 32)->default('approved')->after('created_by');

            $table->timestamp('submitted_at')->nullable()->after('status');
            $table->foreignId('submitted_by')->nullable()->after('submitted_at')->constrained('users')->nullOnDelete();

            $table->timestamp('approved_at')->nullable()->after('submitted_by');
            $table->foreignId('approved_by')->nullable()->after('approved_at')->constrained('users')->nullOnDelete();

            $table->timestamp('rejected_at')->nullable()->after('approved_by');
            $table->foreignId('rejected_by')->nullable()->after('rejected_at')->constrained('users')->nullOnDelete();

            $table->text('rejection_reason')->nullable()->after('rejected_by');
            $table->text('approval_comment')->nullable()->after('rejection_reason');

            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::table('balanced_scorecards', function (Blueprint $table) {
            $table->dropForeign(['created_by']);
            $table->dropForeign(['submitted_by']);
            $table->dropForeign(['approved_by']);
            $table->dropForeign(['rejected_by']);
            $table->dropColumn([
                'created_by',
                'status',
                'submitted_at',
                'submitted_by',
                'approved_at',
                'approved_by',
                'rejected_at',
                'rejected_by',
                'rejection_reason',
                'approval_comment',
            ]);
        });
    }
};
