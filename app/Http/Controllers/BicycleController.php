<?php

namespace App\Http\Controllers;

use App\Models\Bicycle;
use App\Service\BicycleService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class BicycleController extends Controller
{
    public function index(BicycleService $service): JsonResponse
    {
        return response()->json([
            'bicycles' => $service->all(),
        ]);
    }

    public function store(Request $request, BicycleService $service): RedirectResponse
    {
        $bikeCode = $request->validate([
            'bike_code' => ['required', 'string', 'max:255', 'unique:bicycles,bike_code'],
        ])['bike_code'];

        $service->register($bikeCode);

        return back()->with('success', 'Bicycle registered successfully.');
    }

    public function show(Bicycle $bicycle, BicycleService $service): JsonResponse
    {
        return response()->json([
            'bicycle' => $service->find($bicycle),
        ]);
    }

    public function update(
        Request $request,
        Bicycle $bicycle,
        BicycleService $service
    ): RedirectResponse {
        $validated = $request->validate([
            'bike_code' => ['sometimes', 'string', 'max:255', 'unique:bicycles,bike_code,'.$bicycle->id],
            'status' => ['sometimes', 'string', 'in:available,in_use,maintenance'],
        ]);

        $service->update($bicycle, $validated);

        return back()->with('success', 'Bicycle updated successfully.');
    }

    public function destroy(Bicycle $bicycle, BicycleService $service): RedirectResponse
    {
        $service->delete($bicycle);

        return back()->with('success', 'Bicycle deleted successfully.');
    }
}