<?php

namespace App\Actions\Habits;

use \App\Models\Habit;

class UpdateHabitAction
{
    public function execute($habitsData, $userId, $habit_id)
    {
        $habit = Habit::where('user_id', $userId)
            ->where('id', $habit_id)
            ->first();

        if ($habit) {
            $habit->name = $habitsData['name'];
            $habit->goal = $habitsData['goal'];
            $habit->save();

            return [
                "success" => true,
                "habit" => $habit
            ];
        }

        return [
            "success" => false,
        ];
    }
}
