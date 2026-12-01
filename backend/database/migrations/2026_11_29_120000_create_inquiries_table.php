<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Consultation requests submitted through the public BizPath website.
     */
    public function up(): void
    {
        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 20)->unique();
            $table->string('name', 120);
            $table->string('email', 190)->index();
            $table->string('phone', 40);
            $table->string('company', 160)->nullable();
            $table->string('country', 2);
            $table->json('services')->nullable();
            $table->json('jurisdictions')->nullable();
            $table->string('timeline', 20)->nullable();
            $table->string('contact_method', 20)->default('email');
            $table->text('message')->nullable();
            $table->string('locale', 2)->default('en');
            $table->string('source_page')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent')->nullable();
            $table->timestamp('consented_at');
            $table->string('status', 20)->default('new')->index(); // new | contacted | qualified | closed
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inquiries');
    }
};
