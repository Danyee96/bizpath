<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * A consultation booked through Cal.com after the enquiry form: recorded by the Cal.com webhook
 * (App\Http\Controllers\Api\CalWebhookController), matched to the enquiry by its reference.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('inquiries', function (Blueprint $table) {
            $table->string('booking_uid', 120)->nullable()->index()->after('status');
            $table->string('booking_status', 20)->nullable()->after('booking_uid');
            $table->timestamp('booked_for')->nullable()->after('booking_status');
            $table->timestamp('booked_until')->nullable()->after('booked_for');
        });
    }

    public function down(): void
    {
        Schema::table('inquiries', function (Blueprint $table) {
            $table->dropColumn(['booking_uid', 'booking_status', 'booked_for', 'booked_until']);
        });
    }
};
