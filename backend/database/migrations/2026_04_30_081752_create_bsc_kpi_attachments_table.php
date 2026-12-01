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
        Schema::create('bsc_kpi_attachments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bsc_kpi_id')->constrained('bsc_kpis')->cascadeOnDelete();
            $table->foreignId('uploaded_by')->constrained('users')->cascadeOnDelete();
            $table->string('original_name');
            $table->string('stored_name');
            $table->string('mime_type', 100)->nullable();
            $table->unsignedBigInteger('size')->nullable()->comment('bytes');
            $table->string('disk', 30)->default('local');
            $table->string('path');
            $table->timestamps();

            $table->index('bsc_kpi_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bsc_kpi_attachments');
    }
};
