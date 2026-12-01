<?php

namespace App\Service;

use App\Models\Station;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Validation\ValidationException;

class StationService
{
    /** @return Collection<int, Station> */
    public function all(): Collection
    {
        return Station::query()
            ->withCount(['departureTrips', 'arrivalTrips'])
            ->orderBy('station_name')
            ->get();
    }

    public function find(Station $station): Station
    {
        return $station->load(['departureTrips', 'arrivalTrips']);
    }

    /** @param array{station_name: string, location: string} $data */
    public function create(array $data): Station
    {
        return Station::query()->create($data);
    }

    /** @param array{station_name?: string, location?: string} $data */
    public function update(Station $station, array $data): Station
    {
        $station->update($data);

        return $station->refresh();
    }

    public function delete(Station $station): void
    {
        if ($station->departureTrips()->exists() || $station->arrivalTrips()->exists()) {
            throw ValidationException::withMessages([
                'station' => 'A station with trip history cannot be deleted.',
            ]);
        }

        $station->delete();
    }
}
