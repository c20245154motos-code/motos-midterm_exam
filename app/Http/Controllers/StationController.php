<?php

namespace App\Http\Controllers;

use App\Models\Station;
use App\Service\StationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class StationController extends Controller
{
    public function index(StationService $service): JsonResponse
    {
        return response()->json([
            'stations' => $service->all(),
        ]);
    }

    public function store(Request $request, StationService $service): RedirectResponse
    {
        $validated = $request->validate([
            'station_name' => ['required', 'string', 'max:255', 'unique:stations,station_name'],
            'location' => ['required', 'string', 'max:255'],
        ]);

        $service->create($validated);

        return back()->with('success', 'Station created successfully.');
    }

    public function show(Station $station, StationService $service): JsonResponse
    {
        return response()->json([
            'station' => $service->find($station),
        ]);
    }

    public function update(
        Request $request,
        Station $station,
        StationService $service
    ): RedirectResponse
    {
        $validated = $request->validate([
            'station_name' => [
                'sometimes',
                'string',
                'max:255',
                'unique:stations,station_name,'.$station->id,
            ],
            'location' => ['sometimes', 'string', 'max:255'],
        ]);

        $service->update($station, $validated);

        return back()->with('success', 'Station updated successfully.');
    }

    public function destroy(Station $station, StationService $service): RedirectResponse
    {
        $service->delete($station);

        return back()->with('success', 'Station deleted successfully.');
    }
}