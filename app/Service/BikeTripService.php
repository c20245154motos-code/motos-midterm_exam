<?php

namespace App\Service;

use App\Models\Bicycle;
use App\Models\BikeTrip;
use App\Models\Station;
use App\Models\UserCard;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BikeTripService
{
    /** @return Collection<int, BikeTrip> */
    public function all(): Collection
    {
        return BikeTrip::query()
            ->with(['bicycle', 'userCard', 'startStation', 'endStation'])
            ->latest('start_time')
            ->get();
    }

    public function find(BikeTrip $trip): BikeTrip
    {
        return $trip->load(['bicycle', 'userCard', 'startStation', 'endStation']);
    }

    public function startTrip(
        UserCard $userCard,
        Bicycle $bicycle,
        Station $station,
        string $unlockFee,
        string $minuteRate
    ): BikeTrip {
        if (! is_numeric($unlockFee) || (float) $unlockFee < 0) {
            throw ValidationException::withMessages([
                'unlock_fee' => 'The unlock fee must be a non-negative number.',
            ]);
        }

        if (! is_numeric($minuteRate) || (float) $minuteRate < 0) {
            throw ValidationException::withMessages([
                'minute_rate' => 'The minute rate must be a non-negative number.',
            ]);
        }

        return DB::transaction(function () use ($userCard, $bicycle, $station, $unlockFee, $minuteRate) {
            $card = UserCard::query()->lockForUpdate()->findOrFail($userCard->id);
            $lockedBicycle = Bicycle::query()->lockForUpdate()->findOrFail($bicycle->id);

            if ($lockedBicycle->status !== 'available') {
                throw ValidationException::withMessages([
                    'bicycle' => 'This bicycle is not available.',
                ]);
            }

            $hasActiveTrip = BikeTrip::query()
                ->where('user_card_id', $card->id)
                ->whereNull('end_time')
                ->lockForUpdate()
                ->exists();

            if ($hasActiveTrip) {
                throw ValidationException::withMessages([
                    'user_card' => 'This card already has an active trip.',
                ]);
            }

            $trip = $card->trips()->create([
                'bicycle_id' => $lockedBicycle->id,
                'start_station_id' => $station->id,
                'start_time' => now(),
                'unlock_fee' => round((float) $unlockFee, 2),
                'minute_rate' => round((float) $minuteRate, 2),
            ]);

            $lockedBicycle->update(['status' => 'in_use']);

            return $trip;
        });
    }

    public function endTrip(BikeTrip $trip, Station $station): BikeTrip
    {
        return DB::transaction(function () use ($trip, $station) {
            $snapshot = BikeTrip::query()->findOrFail($trip->id);

            UserCard::query()->lockForUpdate()->findOrFail($snapshot->user_card_id);
            $bicycle = Bicycle::query()->lockForUpdate()->findOrFail($snapshot->bicycle_id);
            $lockedTrip = BikeTrip::query()->lockForUpdate()->findOrFail($snapshot->id);

            if ($lockedTrip->end_time !== null) {
                throw ValidationException::withMessages([
                    'trip' => 'This trip has already ended.',
                ]);
            }

            $endedAt = now();
            $minutes = max(
                1,
                (int) ceil($lockedTrip->start_time->diffInSeconds($endedAt) / 60)
            );
            $cost = round(
                (float) $lockedTrip->unlock_fee + ($minutes * (float) $lockedTrip->minute_rate),
                2
            );

            $lockedTrip->update([
                'end_station_id' => $station->id,
                'end_time' => $endedAt,
                'trip_duration_min' => $minutes,
                'total_trip_cost' => $cost,
            ]);

            $bicycle->update(['status' => 'available']);

            return $lockedTrip->refresh();
        });
    }

    public function delete(BikeTrip $trip): void
    {
        if ($trip->end_time === null) {
            throw ValidationException::withMessages([
                'trip' => 'An active trip cannot be deleted.',
            ]);
        }

        $trip->delete();
    }
}