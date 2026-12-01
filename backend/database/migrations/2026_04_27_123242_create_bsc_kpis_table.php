<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bsc_kpis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bsc_objective_id')
                  ->constrained('bsc_objectives')
                  ->cascadeOnDelete();
            $table->string('name');
            $table->text('description')->nullable();
            // Settings
            $table->string('kpi_type')->default('higher_is_better'); // higher_is_better | lower_is_better | milestone
            $table->string('measurement_frequency')->default('Quarterly'); // Monthly | Quarterly | Semi-Annual | Annual
            $table->string('unit_of_measurement')->default('Number'); // Number | Percentage | Currency | Days | etc.
            $table->decimal('weight', 5, 2)->nullable();     // 0–100
            $table->decimal('baseline', 15, 4)->nullable();
            $table->decimal('final_target', 15, 4)->nullable();
            // Period targets & scores stored as JSON arrays
            $table->json('period_targets')->nullable();  // [{period, label, target, actual}, ...]
            $table->json('quarter_scores')->nullable();  // {q1_m1: 3, q1_q1: 4, ...}
            $table->timestamps();

            $table->index('bsc_objective_id');
            $table->index('measurement_frequency');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bsc_kpis');
    }
};
