<?php

namespace Tests\Feature;

use App\Models\Bicycle;
use App\Models\Station;
use App\Models\User;
use App\Models\UserCard;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $this->actingAs($user = User::factory()->create());

        Bicycle::query()->create([
            'bike_code' => 'BIKE-100',
            'status' => 'available',
        ]);
        Station::query()->create([
            'station_name' => 'Central Station',
            'location' => 'Downtown',
        ]);
        UserCard::query()->create([
            'card_id' => 'CARD-100',
            'user_id' => $user->id,
            'balance' => 25,
        ]);

        $this->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('totalBicycles', 1)
                ->where('totalStations', 1)
                ->where('totalUserCards', 1)
                ->where('bicycles.0.bike_code', 'BIKE-100')
                ->where('stations.0.station_name', 'Central Station')
                ->where('userCards.0.card_id', 'CARD-100')
                ->has('services', 4)
                ->where('services.0.name', 'Bicycle Service')
                ->where('services.1.name', 'Bike Trip Service')
                ->where('services.2.name', 'Station Service')
                ->where('services.3.name', 'User Card Service')
            );
    }

    public function test_authenticated_users_can_manage_dashboard_records()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $this->from('/dashboard')->post('/bicycles', [
            'bike_code' => 'BIKE-200',
        ])->assertRedirect('/dashboard');
        $bicycle = Bicycle::query()->where('bike_code', 'BIKE-200')->firstOrFail();

        $this->from('/dashboard')->post('/stations', [
            'station_name' => 'North Station',
            'location' => 'North',
        ])->assertRedirect('/dashboard');
        $startStation = Station::query()->where('station_name', 'North Station')->firstOrFail();

        $this->from('/dashboard')->post('/stations', [
            'station_name' => 'South Station',
            'location' => 'South',
        ])->assertRedirect('/dashboard');
        $endStation = Station::query()->where('station_name', 'South Station')->firstOrFail();

        $this->from('/dashboard')->post('/user-cards', [
            'card_id' => 'CARD-200',
            'user_id' => $user->id,
            'balance' => 50,
        ])->assertRedirect('/dashboard');
        $cardId = UserCard::query()->where('card_id', 'CARD-200')->value('id');

        $this->from('/dashboard')->patch("/bicycles/{$bicycle->id}", [
            'bike_code' => 'BIKE-201',
            'status' => 'available',
        ])->assertRedirect('/dashboard');
        $this->assertDatabaseHas('bicycles', [
            'id' => $bicycle->id,
            'bike_code' => 'BIKE-201',
        ]);

        $this->from('/dashboard')->patch("/stations/{$startStation->id}", [
            'location' => 'North Entrance',
        ])->assertRedirect('/dashboard');
        $this->assertDatabaseHas('stations', [
            'id' => $startStation->id,
            'location' => 'North Entrance',
        ]);

        $this->from('/dashboard')->patch("/user-cards/{$cardId}", [
            'balance' => 75,
        ])->assertRedirect('/dashboard');
        $this->assertDatabaseHas('user_cards', [
            'id' => $cardId,
            'balance' => 75,
        ]);

        $this->from('/dashboard')->post('/bicycle-trips', [
            'user_card_id' => $cardId,
            'bicycle_id' => $bicycle->id,
            'start_station_id' => $startStation->id,
            'unlock_fee' => 5,
            'minute_rate' => 2,
        ])->assertRedirect('/dashboard');
        $tripId = (int) \DB::table('bike_trips')->value('id');

        $this->from('/dashboard')->patch("/bicycle-trips/{$tripId}", [
            'end_station_id' => $endStation->id,
        ])->assertRedirect('/dashboard');
        $this->assertDatabaseHas('bike_trips', [
            'id' => $tripId,
            'end_station_id' => $endStation->id,
        ]);

        $this->from('/dashboard')->delete("/bicycle-trips/{$tripId}")
            ->assertRedirect('/dashboard');
        $this->from('/dashboard')->delete("/bicycles/{$bicycle->id}")
            ->assertRedirect('/dashboard');
        $this->from('/dashboard')->delete("/user-cards/{$cardId}")
            ->assertRedirect('/dashboard');
        $this->from('/dashboard')->delete("/stations/{$startStation->id}")
            ->assertRedirect('/dashboard');
        $this->from('/dashboard')->delete("/stations/{$endStation->id}")
            ->assertRedirect('/dashboard');

        $this->assertDatabaseMissing('bicycles', ['id' => $bicycle->id]);
        $this->assertDatabaseMissing('bike_trips', ['id' => $tripId]);
        $this->assertDatabaseMissing('user_cards', ['id' => $cardId]);
    }
}
