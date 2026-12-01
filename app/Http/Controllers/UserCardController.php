<?php

namespace App\Http\Controllers;

use App\Models\UserCard;
use App\Service\UserCardService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserCardController extends Controller
{
    public function index(UserCardService $service): JsonResponse
    {
        return response()->json([
            'cards' => $service->all(),
        ]);
    }

    public function store(Request $request, UserCardService $service): RedirectResponse
    {
        $validated = $request->validate([
            'card_id' => ['required', 'string', 'max:255', 'unique:user_cards,card_id'],
            'user_id' => ['nullable', 'integer', 'exists:users,id'],
            'balance' => ['required', 'numeric', 'min:0'],
        ]);

        $service->create($validated);

        return back()->with('success', 'User card created successfully.');
    }

    public function show(UserCard $userCard, UserCardService $service): JsonResponse
    {
        return response()->json([
            'card' => $service->find($userCard),
        ]);
    }

    public function update(
        Request $request,
        UserCard $userCard,
        UserCardService $service
    ): RedirectResponse
    {
        $validated = $request->validate([
            'card_id' => [
                'sometimes',
                'string',
                'max:255',
                Rule::unique('user_cards', 'card_id')->ignore($userCard->id),
            ],
            'user_id' => ['sometimes', 'nullable', 'integer', 'exists:users,id'],
            'balance' => ['sometimes', 'numeric', 'min:0'],
        ]);

        $service->update($userCard, $validated);

        return back()->with('success', 'User card updated successfully.');
    }

    public function destroy(UserCard $userCard, UserCardService $service): RedirectResponse
    {
        $service->delete($userCard);

        return back()->with('success', 'User card deleted successfully.');
    }
}
