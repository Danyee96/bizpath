<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('balanced_scorecards', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->unsignedTinyInteger('level'); // 1=Holding, 2=Sector, 3=Sub-unit
            $table->foreignId('parent_id')
                  ->nullable()
                  ->constrained('balanced_scorecards')
                  ->nullOnDelete();
            $table->timestamps();

            $table->index('parent_id');
            $table->index('level');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('balanced_scorecards');
    }
};
