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
        Schema::table('users', function (Blueprint $table) {
            // Drop the existing name column
            $table->dropColumn('name');

            // Add new columns
            $table->string('first_name')->after('id');
            $table->string('last_name')->after('first_name');
            $table->string('username')->unique()->after('last_name');
            $table->string('phone')->nullable()->after('username');
            $table->string('phone_country_code')->nullable()->after('phone');
            $table->string('phone_formatted')->nullable()->after('phone_country_code');
            $table->enum('status', ['active', 'inactive', 'pending'])->default('active')->after('email');
            $table->boolean('password_reset_required')->default(false)->after('password');
            $table->timestamp('last_active_at')->nullable()->after('status');
            $table->string('avatar')->nullable()->after('last_active_at');
            $table->string('google_id')->nullable()->after('avatar');
            $table->string('microsoft_id')->nullable()->after('google_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Add back name column
            $table->string('name')->after('id');

            // Drop new columns
            $table->dropColumn([
                'first_name',
                'last_name',
                'username',
                'phone',
                'phone_country_code',
                'phone_formatted',
                'status',
                'password_reset_required',
                'last_active_at',
                'avatar',
                'google_id',
                'microsoft_id'
            ]);
        });
    }
};
