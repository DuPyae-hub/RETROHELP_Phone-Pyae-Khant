<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pill_dispenses', function (Blueprint $table) {
            $table->id('dispense_id');

            // Linked to identities without exposing patient personal data.
            $table->foreignId('patient_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('staff_id')->constrained('users')->onDelete('cascade');

            // Relationships required by your ER diagram.
            $table->foreignId('art_center_id')->constrained('art_centers')->onDelete('cascade');
            $table->foreignId('navigation_id')->nullable()->constrained('navigations')->nullOnDelete();

            $table->enum('status', ['Pending', 'Received', 'Given'])->default('Pending');
            $table->dateTime('dispense_date')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pill_dispenses');
    }
};

