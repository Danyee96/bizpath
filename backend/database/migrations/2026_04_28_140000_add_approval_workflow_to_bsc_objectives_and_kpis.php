<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Same lifecycle shape as balanced_scorecards / SAIP strategic_plans:
 * draft → pending → approved | rejected.
 *
 * KPIs also track measurements_* for Update KPI (period actuals / quarter_scores).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bsc_objectives', function (Blueprint $table) {
            $table->foreignId('created_by')->nullable()->after('perspective')->constrained('users')->nullOnDelete();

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

        Schema::table('bsc_kpis', function (Blueprint $table) {
            $table->foreignId('created_by')->nullable()->after('bsc_objective_id')->constrained('users')->nullOnDelete();

            // KPI definition lifecycle
            $table->string('status', 32)->default('approved')->after('created_by');

            $table->timestamp('submitted_at')->nullable()->after('status');
            $table->foreignId('submitted_by')->nullable()->after('submitted_at')->constrained('users')->nullOnDelete();

            $table->timestamp('approved_at')->nullable()->after('submitted_by');
            $table->foreignId('approved_by')->nullable()->after('approved_at')->constrained('users')->nullOnDelete();

            $table->timestamp('rejected_at')->nullable()->after('approved_by');
            $table->foreignId('rejected_by')->nullable()->after('rejected_at')->constrained('users')->nullOnDelete();

            $table->text('rejection_reason')->nullable()->after('rejected_by');
            $table->text('approval_comment')->nullable()->after('rejection_reason');

            // Measurement updates (period actuals / scores)
            $table->string('measurements_status', 32)->default('approved')->after('approval_comment');

            $table->timestamp('measurements_submitted_at')->nullable()->after('measurements_status');
            $table->foreignId('measurements_submitted_by')->nullable()->after('measurements_submitted_at')->constrained('users')->nullOnDelete();

            $table->timestamp('measurements_approved_at')->nullable()->after('measurements_submitted_by');
            $table->foreignId('measurements_approved_by')->nullable()->after('measurements_approved_at')->constrained('users')->nullOnDelete();

            $table->timestamp('measurements_rejected_at')->nullable()->after('measurements_approved_by');
            $table->foreignId('measurements_rejected_by')->nullable()->after('measurements_rejected_at')->constrained('users')->nullOnDelete();

            $table->text('measurements_rejection_reason')->nullable()->after('measurements_rejected_by');
            $table->text('measurements_approval_comment')->nullable()->after('measurements_rejection_reason');

            $table->index('status');
            $table->index('measurements_status');
        });
    }

    public function down(): void
    {
        Schema::table('bsc_objectives', function (Blueprint $table) {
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

        Schema::table('bsc_kpis', function (Blueprint $table) {
            $table->dropForeign(['created_by']);
            $table->dropForeign(['submitted_by']);
            $table->dropForeign(['approved_by']);
            $table->dropForeign(['rejected_by']);
            $table->dropForeign(['measurements_submitted_by']);
            $table->dropForeign(['measurements_approved_by']);
            $table->dropForeign(['measurements_rejected_by']);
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
                'measurements_status',
                'measurements_submitted_at',
                'measurements_submitted_by',
                'measurements_approved_at',
                'measurements_approved_by',
                'measurements_rejected_at',
                'measurements_rejected_by',
                'measurements_rejection_reason',
                'measurements_approval_comment',
            ]);
        });
    }
};
