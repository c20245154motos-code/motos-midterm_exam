<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\BicycleController;
use App\Http\Controllers\BicycleTripController;
use App\Http\Controllers\StationController;
use App\Http\Controllers\UserCardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
    Route::apiResource('bicycles', BicycleController::class)
        ->parameters(['bicycles' => 'bicycle']);
    Route::apiResource('stations', StationController::class)
        ->parameters(['stations' => 'station']);
    Route::apiResource('user-cards', UserCardController::class)
        ->parameters(['user-cards' => 'userCard']);
    Route::apiResource('bicycle-trips', BicycleTripController::class)
        ->parameters(['bicycle-trips' => 'bicycleTrip'])
        ->except(['store']);
    Route::post('bicycle-trips', [BicycleTripController::class, 'store'])
        ->name('bicycle-trips.store');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
