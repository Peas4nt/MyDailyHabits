<?php

use App\Actions\Habits\SetHabitStatusAction;
use App\Models\Habit;
use App\Models\HabitStatus;
use App\Models\User;

test('SetHabitStatusAction creates status when not exists', function () {
    $user = User::factory()->create();
    $habit = Habit::factory()->create(['user_id' => $user->id]);

    $action = new SetHabitStatusAction();
    $result = $action->execute([
        'habit_id' => $habit->id,
        'date' => '2026-03-01',
        'status' => 1,
    ]);

    expect($result['success'])->toBeTrue();
    $this->assertDatabaseHas('habit_statuses', [
        'habit_id' => $habit->id,
        'date' => '2026-03-01',
        'status' => 1,
    ]);
});

test('SetHabitStatusAction deletes status when status is 0', function () {
    $user = User::factory()->create();
    $habit = Habit::factory()->create(['user_id' => $user->id]);

    HabitStatus::factory()->create([
        'habit_id' => $habit->id,
        'date' => '2026-03-01',
        'status' => 1,
    ]);

    $action = new SetHabitStatusAction();
    $result = $action->execute([
        'habit_id' => $habit->id,
        'date' => '2026-03-01',
        'status' => 0,
    ]);

    expect($result['success'])->toBeTrue();
    $this->assertDatabaseMissing('habit_statuses', [
        'habit_id' => $habit->id,
        'date' => '2026-03-01',
    ]);
});

