<?php

namespace Database\Factories;

use App\Models\Habit;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class HabitFactory extends Factory
{
    protected $model = Habit::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->word(),
            'goal' => $this->faker->numberBetween(1, 10),
            'order' => $this->faker->numberBetween(1, 100),
            'user_id' => User::factory(),
        ];
    }
}

