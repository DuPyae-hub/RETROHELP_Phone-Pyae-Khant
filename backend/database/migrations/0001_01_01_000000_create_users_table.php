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
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            // Privacy-first identity for Patient role:
            // - nickname is the primary identifier
            // - no email / real name required or stored for patients
            $table->string('nickname')->unique()->nullable();
            $table->string('full_name')->nullable();
            $table->string('password');

            // RBAC
            $table->foreignId('role_id')->constrained('roles')->onDelete('cascade');
            $table->boolean('is_verified')->default(false);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
