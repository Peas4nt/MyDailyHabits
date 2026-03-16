<?php

namespace Database\Factories;

use App\Models\Habit;
use App\Models\HabitStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

class HabitStatusFactory extends Factory
{
    protected $model = HabitStatus::class;

    public function definition(): array
    {
        return [
            'habit_id' => Habit::factory(),
            'date' => $this->faker->date(),
            'status' => $this->faker->numberBetween(0, 2),
        ];
    }
}

