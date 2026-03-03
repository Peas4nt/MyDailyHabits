<?php

namespace App\Actions\Habits;

use \App\Models\Habit;

class CreateHabitAction
{
    public function execute($habitsData, int $userId)
    {
        $order = Habit::where('user_id', $userId)->max('order') + 1;

        $habit = Habit::create([
            'name'    => $habitsData['name'],
            'goal'    => $habitsData['goal'],
            'order'   => $order,
            'user_id' => $userId,
        ]);

        return [
            'habit'   => $habit,
            'success' => true,
        ];
    }
}
