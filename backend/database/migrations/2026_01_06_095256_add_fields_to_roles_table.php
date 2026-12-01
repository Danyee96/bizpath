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
        Schema::table('roles', function (Blueprint $table) {
            $table->string('description')->nullable()->after('name');
            $table->string('status')->default('Active')->after('description');
            $table->string('icon')->nullable()->after('status');
            $table->string('icon_color')->nullable()->after('icon');
            $table->string('icon_bg')->nullable()->after('icon_color');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('roles', function (Blueprint $table) {
            $table->dropColumn(['description', 'status', 'icon', 'icon_color', 'icon_bg']);
        });
    }
};
