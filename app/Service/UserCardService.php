<?php

namespace App\Service;

use App\Models\UserCard;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Validation\ValidationException;

class UserCardService
{
    /** @return Collection<int, UserCard> */
    public function all(): Collection
    {
        return UserCard::query()->latest()->get();
    }

    public function find(UserCard $userCard): UserCard
    {
        return $userCard->load('trips');
    }

    /** @param array{card_id: string, user_id?: int|null, balance: numeric-string|int|float} $data */
    public function create(array $data): UserCard
    {
        return UserCard::query()->create($data);
    }

    /** @param array{card_id?: string, user_id?: int|null, balance?: numeric-string|int|float} $data */
    public function update(UserCard $userCard, array $data): UserCard
    {
        $userCard->update($data);

        return $userCard->refresh();
    }

    public function delete(UserCard $userCard): void
    {
        if ($userCard->trips()->whereNull('end_time')->exists()) {
            throw ValidationException::withMessages([
                'card' => 'A card with an active trip cannot be deleted.',
            ]);
        }

        $userCard->delete();
    }
}
