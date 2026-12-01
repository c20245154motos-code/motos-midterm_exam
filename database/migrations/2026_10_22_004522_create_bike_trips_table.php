<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bike_trips', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_card_id')->constrained()->cascadeOnDelete();
            $table->foreignId('bicycle_id')->constrained()->cascadeOnDelete();
            $table->foreignId('start_station_id')->constrained('stations')->cascadeOnDelete();
            $table->foreignId('end_station_id')->nullable()->constrained('stations')->nullOnDelete();
            $table->timestamp('start_time');
            $table->timestamp('end_time')->nullable();
            $table->integer('trip_duration_min')->nullable();
            $table->decimal('unlock_fee', 8, 2);
            $table->decimal('minute_rate', 8, 2);
            $table->decimal('total_trip_cost', 8, 2)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bike_trips');
    }
};

