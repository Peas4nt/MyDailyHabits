<?php

namespace App\Actions\Habits;

use \App\Models\Habit;
use \App\Models\HabitStatus;

class SetHabitStatusAction
{
    public function execute($data)
    {
        $habit_id = $data['habit_id'];
        $date = $data['date'];
        $status = $data['status'];

        $this->changeStatus($habit_id, $date, $status);

        return [
            'success' => true,
        ];
    }

    private function changeStatus(int $habitId, string $date, string $status)
    {
        $habitStatus = HabitStatus::where('habit_id', $habitId)
            ->where('date', $date)
            ->first();

        if ($habitStatus) {
            if ($status == 0) {
                $habitStatus->delete();
                return;
            }
            $habitStatus->status = $status;
            $habitStatus->save();
        } else {
            HabitStatus::create([
                'habit_id' => $habitId,
                'date' => $date,
                'status' => $status,
            ]);
        }
    }
}
