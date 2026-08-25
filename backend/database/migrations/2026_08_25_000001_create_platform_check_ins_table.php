<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('platform_check_ins', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('platform_id')->constrained()->cascadeOnDelete();
            $table->date('check_in_date');
            $table->timestamps();
            $table->unique(['user_id', 'platform_id', 'check_in_date'], 'daily_platform_check_in_unique');
            $table->index(['user_id', 'check_in_date']);
        });
    }

    public function down(): void {
        Schema::dropIfExists('platform_check_ins');
    }
};
