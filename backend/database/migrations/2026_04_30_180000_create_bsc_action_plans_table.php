<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bsc_action_plans', function (Blueprint $table) {
            $table->id();

            // Owning KPI
            $table->foreignId('bsc_kpi_id')
                  ->constrained('bsc_kpis')
                  ->cascadeOnDelete();

            // Auto-generated human-readable IDs
            $table->string('action_id', 32)->unique();      // ACT-001, ACT-002, …
            $table->string('commentary_id', 32)->unique();  // COM-001, COM-002, …

            // Content
            $table->text('description');
            $table->string('owner')->nullable();
            $table->date('assign_date')->nullable();
            $table->date('due_date')->nullable();
            $table->string('priority', 32)->default('medium'); // low | medium | high | critical

            // Approval workflow  (draft → pending → approved | rejected)
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();

            $table->string('approval_status', 32)->default('draft');

            $table->timestamp('submitted_at')->nullable();
            $table->foreignId('submitted_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamp('approved_at')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamp('rejected_at')->nullable();
            $table->foreignId('rejected_by')->nullable()->constrained('users')->nullOnDelete();

            $table->text('rejection_reason')->nullable();
            $table->text('approval_comment')->nullable();

            $table->timestamps();

            $table->index('bsc_kpi_id');
            $table->index('approval_status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bsc_action_plans');
    }
};
