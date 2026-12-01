<?php

namespace App\Http\Controllers;

use App\Models\Bicycle;
use App\Models\BikeTrip;
use App\Models\Station;
use App\Models\UserCard;
use App\Service\BikeTripService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class BicycleTripController extends Controller
{
    public function index(BikeTripService $service): JsonResponse
    {
        return response()->json([
            'trips' => $service->all(),
        ]);
    }

    public function store(Request $request, BikeTripService $service): RedirectResponse
    {
        $validated = $request->validate([
            'user_card_id' => ['required', 'integer', 'exists:user_cards,id'],
            'bicycle_id' => ['required', 'integer', 'exists:bicycles,id'],
            'start_station_id' => ['required', 'integer', 'exists:stations,id'],
            'unlock_fee' => ['required', 'numeric', 'min:0'],
            'minute_rate' => ['required', 'numeric', 'min:0'],
        ]);

        $service->startTrip(
            UserCard::findOrFail($validated['user_card_id']),
            Bicycle::findOrFail($validated['bicycle_id']),
            Station::findOrFail($validated['start_station_id']),
            (string) $validated['unlock_fee'],
            (string) $validated['minute_rate']
        );

        return back()->with('success', 'Trip started successfully.');
    }

    public function show(BikeTrip $bicycleTrip, BikeTripService $service): JsonResponse
    {
        return response()->json([
            'trip' => $service->find($bicycleTrip),
        ]);
    }

    public function update(
        Request $request,
        BikeTrip $bicycleTrip,
        BikeTripService $service
    ): RedirectResponse {
        $validated = $request->validate([
            'end_station_id' => ['required', 'integer', 'exists:stations,id'],
        ]);

        $service->endTrip(
            $bicycleTrip,
            Station::findOrFail($validated['end_station_id'])
        );

        return back()->with('success', 'Trip ended successfully.');
    }

    public function destroy(BikeTrip $bicycleTrip, BikeTripService $service): RedirectResponse
    {
        $service->delete($bicycleTrip);

        return back()->with('success', 'Trip deleted successfully.');
    }
}