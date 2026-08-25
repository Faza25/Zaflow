<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('platforms', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->char('currency', 3)->default('USD');
            $table->string('color', 20)->default('#6954d9');
            $table->timestamps();
            $table->unique(['user_id', 'name']);
        });
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('platform_id')->constrained()->cascadeOnDelete();
            $table->enum('type', ['income', 'expense']);
            $table->decimal('amount', 18, 2);
            $table->char('currency', 3);
            $table->string('description')->nullable();
            $table->date('transaction_date');
            $table->timestamps();
            $table->index(['user_id', 'transaction_date']);
        });
        Schema::create('exchange_rates', function (Blueprint $table) {
            $table->id();
            $table->char('currency_from', 3);
            $table->char('currency_to', 3);
            $table->decimal('rate', 18, 8);
            $table->date('effective_date');
            $table->timestamps();
            $table->unique(['currency_from', 'currency_to', 'effective_date'], 'rate_pair_date_unique');
        });
    }
    public function down(): void {
        Schema::dropIfExists('exchange_rates');
        Schema::dropIfExists('transactions');
        Schema::dropIfExists('platforms');
    }
};
