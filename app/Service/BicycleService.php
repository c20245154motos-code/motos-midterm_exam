<?php

namespace App\Service;

use App\Models\Bicycle;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BicycleService
{
    public function register(string $bikeCode): Bicycle
    {
        if (trim($bikeCode) === '') {
            throw ValidationException::withMessages([
                'bike_code' => 'A bicycle code is required.',
            ]);
        }

        return Bicycle::query()->create([
            'bike_code' => $bikeCode,
            'status' => 'available',
        ]);
    }

    /** @return Collection<int, Bicycle> */
    public function availableBicycles(): Collection
    {
        return Bicycle::query()
            ->where('status', 'available')
            ->orderBy('bike_code')
            ->get();
    }

    public function markAvailable(Bicycle $bicycle): Bicycle
    {
        return DB::transaction(function () use ($bicycle) {
            $lockedBicycle = Bicycle::query()->lockForUpdate()->findOrFail($bicycle->id);

            if ($lockedBicycle->trips()->whereNull('end_time')->exists()) {
                throw ValidationException::withMessages([
                    'bicycle' => 'A bicycle with an active trip cannot be marked available.',
                ]);
            }

            $lockedBicycle->update(['status' => 'available']);

            return $lockedBicycle->refresh();
        });
    }
}