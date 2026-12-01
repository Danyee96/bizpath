<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bsc_objectives', function (Blueprint $table) {
            $table->foreignId('parent_objective_id')
                ->nullable()
                ->after('perspective')
                ->constrained('bsc_objectives')
                ->restrictOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('bsc_objectives', function (Blueprint $table) {
            $table->dropForeign(['parent_objective_id']);
        });
    }
};
