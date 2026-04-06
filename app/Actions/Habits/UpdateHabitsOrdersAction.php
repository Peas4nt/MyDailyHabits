<?php

namespace App\Actions\Habits;

use \App\Models\Habit;

class UpdateHabitsOrdersAction
{
    public function execute($userId, $data)
    {
        $habitsIds = $data['ids'];

        foreach ($habitsIds as $index => $habitId) {
            Habit::where('user_id', $userId)
                ->where('id', $habitId)
                ->update(['order' => $index + 1]);
        }

        return [
            "success" => true,
        ];
    }
}
