<?php

use App\Models\Habit;
use App\Models\User;

test('user can create habit', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->postJson(route('habit.create'), [
        'name' => 'Read',
        'goal' => 10,
    ]);

    $response->assertOk()
        ->assertJsonPath('success', true);

    $this->assertDatabaseHas('habits', [
        'name' => 'Read',
        'goal' => 10,
        'user_id' => $user->id,
    ]);
});

test('user can get list of habits', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    Habit::factory()->count(2)->create(['user_id' => $user->id]);

    $response = $this->getJson('/habit');

    $response->assertOk()
        ->assertJsonPath('success', true)
        ->assertJsonCount(2, 'habits');
});

test('user can update habit', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $habit = Habit::factory()->create(['user_id' => $user->id]);

    $response = $this->putJson(route('habit.update', $habit->id), [
        'name' => 'Updated habit',
        'goal' => 5,
    ]);

    $response->assertOk()
        ->assertJsonPath('success', true);

    $this->assertDatabaseHas('habits', [
        'id' => $habit->id,
        'name' => 'Updated habit',
        'goal' => 5,
    ]);
});

test('user can delete habit', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $habit = Habit::factory()->create(['user_id' => $user->id]);

    $response = $this->deleteJson(route('habit.delete', $habit->id));

    $response->assertOk()
        ->assertJsonPath('success', true);

    $this->assertDatabaseMissing('habits', [
        'id' => $habit->id,
    ]);
});

