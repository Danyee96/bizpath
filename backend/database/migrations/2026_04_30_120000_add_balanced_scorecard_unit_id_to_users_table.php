<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Home entity for scoped roles (Super Admin / OSM Manager / System Administrator see all).
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('balanced_scorecard_unit_id')
                ->nullable()
                ->after('avatar')
                ->constrained('balanced_scorecards')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('balanced_scorecard_unit_id');
        });
    }
};
