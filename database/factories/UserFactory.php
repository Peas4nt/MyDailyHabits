<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        return [
            'username' => 'user_'.uniqid(),
            'email' => 'user_'.uniqid().'@example.com',
            'password' => password_hash('password', PASSWORD_BCRYPT),
        ];
    }
}

