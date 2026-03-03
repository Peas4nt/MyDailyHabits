<?php

namespace App\Actions\Home;

use App\Models\Comment;
use \App\Models\Habit;
use Illuminate\Support\Facades\DB;

class ShowHomePageAction
{
    public function execute(int $userId, ?int $year, ?int $month): array
    {
        $date = $this->resolveMonth($year, $month);

        return [
            'year'              => $date->year,
            'month'             => [
                'id'            => $date->month,
                'name'          => $date->format('F'),
            ],
            'nextMonthUrl'      => $this->nextMonthUrl($date),
            'previousMonthUrl'  => $this->previousMonthUrl($date),
            'days'              => $this->getMonthDays($date),
            'habits'            => $habits = Habit::getAll($userId),
            'habitsStatuses'    => $this->getAllHabitsStatuses($date, $habits),
            'comments'          => $this->getCommentsByMonth($userId, $date),
        ];
    }

    private function resolveMonth(?int $year, ?int $month): \Carbon\Carbon
    {
        return ($year && $month)
            ? \Carbon\Carbon::create($year, $month, 1)
            : now();
    }

    private function nextMonthUrl(\Carbon\Carbon $date): string
    {
        $next = $date->copy()->addMonth();

        return route('home', [
            'year'  => $next->year,
            'month' => $next->month,
        ]);
    }

    private function previousMonthUrl(\Carbon\Carbon $date): string
    {
        $previous = $date->copy()->subMonth();

        return route('home', [
            'year'  => $previous->year,
            'month' => $previous->month,
        ]);
    }

    private function getMonthDays(\Carbon\Carbon $date): array
    {
        $days = [];

        for ($day = 1; $day <= $date->daysInMonth; $day++) {
            $current = $date->copy()->day($day);

            $days[] = [
                'day'           => $day,                     // 1..31
                'weekday_short' => $current->format('D')[0],       // M, T...
                'weekday'       => $current->format('l'),  // Monday
                'date'          => $current->toDateString(),    // YYYY-MM-DD
                'is_weekend'    => $current->isWeekend(),    // true/false
            ];
        }

        return $days;
    }

    private function getAllHabitsStatuses(\Carbon\Carbon $date,\Illuminate\Database\Eloquent\Collection $habits): array
    {
        $allHabitsStatuses = [];
        foreach ($habits as $habit) {
            $allHabitsStatuses[$habit->id] = $this->getHabitStatuses($date, $habit);
        }
        return $allHabitsStatuses;
    }

    private function getHabitStatuses(\Carbon\Carbon $date, $habit): array
    {
        $habitStatusesMonthDays = [];

        $statuses = DB::table('habit_statuses')
            ->where('habit_id', $habit->id)
            ->whereYear('date', $date->year)
            ->whereMonth('date', $date->month)
            ->get()
            ->keyBy('date');

        for ($day = 1; $day <= $date->daysInMonth; $day++) {
            $current = $date->copy()->day($day);

            $statusArray = $statuses->get($current->toDateString());

            $status = $statusArray ? $statusArray->status : 0;

            $habitStatusesMonthDays[] = [
                'day'     => $current,                     // 1..31
                'date'    => $current->toDateString(),    // YYYY-MM-DD
                'status'   => $status,                 // 2 - done, 1 - planned, 0 - none
            ];
        }

        return $habitStatusesMonthDays;
    }

    private function getCommentsByMonth(int $userId, \Carbon\Carbon $date): array
    {
        return Comment::getCommentsByMonth($userId, $date->year, $date->month);
    }
}
