<?php

use App\Actions\Habits\GetHabitAction;
use App\Models\Habit;
use App\Models\User;

test('GetHabitAction returns list of habits for user when id is null', function () {
    $user = User::factory()->create();
    Habit::factory()->count(3)->create(['user_id' => $user->id]);

    $action = new GetHabitAction();
    $result = $action->execute($user->id, null);

    expect($result['success'])->toBeTrue();
    expect($result['habits'])->toHaveCount(3);
});

test('GetHabitAction returns one habit when id is provided', function () {
    $user = User::factory()->create();
    $habit = Habit::factory()->create(['user_id' => $user->id]);

    $action = new GetHabitAction();
    $result = $action->execute($user->id, $habit->id);

    expect($result['success'])->toBeTrue();
    expect($result['habits']->id)->toBe($habit->id);
});

