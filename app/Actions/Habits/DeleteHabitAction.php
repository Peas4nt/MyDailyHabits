<?php

namespace App\Actions\Habits;

use \App\Models\Habit;

class DeleteHabitAction
{
    public function execute(int $userId, int $id)
    {
        $habit = Habit::where('user_id', $userId)
            ->where('id', $id)
            ->first();

        if ($habit) {
            $habit->delete();
            return ['success' => true,];
        }

         return ['success' => false,];
    }
}
