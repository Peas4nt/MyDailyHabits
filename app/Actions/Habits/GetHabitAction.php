<?php

namespace App\Actions\Habits;

use \App\Models\Habit;

class GetHabitAction
{
    public function execute(int $userId, ?int $id)
    {
        if (empty($id)) {
            $data = Habit::where('user_id', $userId)->orderBy('order')->get();
        } else {
            $data = Habit::where('user_id', $userId)->where('id', $id)->first();
        }

        return [
            'habits' => $data,
            'success' => true,
        ];
    }
}
