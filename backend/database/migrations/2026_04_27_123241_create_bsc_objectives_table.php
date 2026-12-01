<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bsc_objectives', function (Blueprint $table) {
            $table->id();
            $table->foreignId('balanced_scorecard_id')
                  ->constrained('balanced_scorecards')
                  ->cascadeOnDelete();
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('perspective'); // Financial | Customers | Internal Processes | Learning & Growth
            $table->timestamps();

            $table->index('balanced_scorecard_id');
            $table->index('perspective');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bsc_objectives');
    }
};
