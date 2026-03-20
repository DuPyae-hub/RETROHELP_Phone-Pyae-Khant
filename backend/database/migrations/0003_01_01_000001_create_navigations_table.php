<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('navigations', function (Blueprint $table) {
            $table->id('navigation_id');

            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('art_center_id')->constrained('art_centers')->onDelete('cascade');

            $table->string('start_location')->nullable();
            $table->string('destination')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('navigations');
    }
};

