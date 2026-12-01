<?php

namespace App\Http\Controllers;

use App\Models\Bicycle;
use App\Models\BikeTrip;
use App\Models\User;
use App\Service\BicycleService;
use App\Service\BikeTripService;
use App\Service\StationService;
use App\Service\UserCardService;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(
        BicycleService $bicycleService,
        BikeTripService $bikeTripService,
        StationService $stationService,
        UserCardService $userCardService
    ): Response
    {
        $totalBicycles = Bicycle::query()->count();
        $availableBicycles = Bicycle::query()
            ->where('status', 'available')
            ->count();
        $rentedBicycles = Bicycle::query()
            ->where('status', 'in_use')
            ->count();
        $maintenanceBicycles = Bicycle::query()
            ->where('status', 'maintenance')
            ->count();
        $activeRentals = BikeTrip::query()
            ->whereNull('end_time')
            ->count();
        $totalRevenue = BikeTrip::query()
            ->whereNotNull('end_time')
            ->sum('total_trip_cost');
        $totalTrips = BikeTrip::query()->count();

        $bicycles = $bicycleService->all();
        $trips = $bikeTripService->all()
            ->map(fn (BikeTrip $trip) => [
                'id' => $trip->id,
                'bicycleId' => $trip->bicycle_id,
                'bikeCode' => $trip->bicycle?->bike_code,
                'userCardId' => $trip->user_card_id,
                'cardId' => $trip->userCard?->card_id,
                'startStationId' => $trip->start_station_id,
                'startStationName' => $trip->startStation?->station_name,
                'endStationName' => $trip->endStation?->station_name,
                'duration' => $trip->trip_duration_min,
                'cost' => $trip->total_trip_cost ?? 0,
                'unlockFee' => $trip->unlock_fee,
                'minuteRate' => $trip->minute_rate,
                'isActive' => $trip->end_time === null,
            ])->values();
        $stations = $stationService->all();
        $userCards = $userCardService->all();
        $totalStations = $stations->count();
        $totalUserCards = $userCards->count();

        return Inertia::render('dashboard', [
            'totalBicycles' => $totalBicycles,
            'availableBicycles' => $availableBicycles,
            'rentedBicycles' => $rentedBicycles,
            'maintenanceBicycles' => $maintenanceBicycles,
            'activeRentals' => $activeRentals,
            'totalTrips' => $totalTrips,
            'totalRevenue' => (float) $totalRevenue,
            'recentTrips' => $trips->take(5)->values(),
            'trips' => $trips,
            'totalStations' => $totalStations,
            'totalUserCards' => $totalUserCards,
            'bicycles' => $bicycles->map(fn (Bicycle $bicycle) => [
                'id' => $bicycle->id,
                'bike_code' => $bicycle->bike_code,
                'status' => $bicycle->status,
            ])->values(),
            'stations' => $stations->map(fn ($station) => [
                'id' => $station->id,
                'station_name' => $station->station_name,
                'location' => $station->location,
            ])->values(),
            'userCards' => $userCards->map(fn ($card) => [
                'id' => $card->id,
                'card_id' => $card->card_id,
                'user_id' => $card->user_id,
                'balance' => $card->balance,
            ])->values(),
            'stationsForForms' => $stations->map(fn ($station) => [
                'id' => $station->id,
                'station_name' => $station->station_name,
            ])->values(),
            'bicyclesForForms' => $bicycles->map(fn (Bicycle $bicycle) => [
                'id' => $bicycle->id,
                'bike_code' => $bicycle->bike_code,
                'status' => $bicycle->status,
            ])->values(),
            'cardsForForms' => $userCards->map(fn ($card) => [
                'id' => $card->id,
                'card_id' => $card->card_id,
            ])->values(),
            'users' => User::query()
                ->orderBy('name')
                ->get(['id', 'name']),
            'services' => [
                [
                    'name' => 'Bicycle Service',
                    'className' => 'BicycleService',
                    'description' => 'Register bicycles and manage their availability.',
                    'recordCount' => $totalBicycles,
                ],
                [
                    'name' => 'Bike Trip Service',
                    'className' => 'BikeTripService',
                    'description' => 'Start and complete rentals and calculate trip costs.',
                    'recordCount' => $totalTrips,
                ],
                [
                    'name' => 'Station Service',
                    'className' => 'StationService',
                    'description' => 'Manage bicycle docking stations and locations.',
                    'recordCount' => $stations->count(),
                ],
                [
                    'name' => 'User Card Service',
                    'className' => 'UserCardService',
                    'description' => 'Manage rental cards and their balances.',
                    'recordCount' => $userCards->count(),
                ],
            ],
        ]);
    }
}
