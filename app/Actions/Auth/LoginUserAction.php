<?php

namespace App\Actions\Auth;

use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class LoginUserAction
{
    public function execute(array $credentials, bool $remember = false)
    {
        if (!Auth::attempt($credentials, $remember))
        {
            throw ValidationException::withMessages([
                'email' => 'Invalid email or password.',
            ]);
        }

        return [
            'success' => true,
            'message' => 'User logged in successfully',
            'data' => [
                'user' => Auth::user(),
                'token' => Auth::user()->createToken('auth_token')->plainTextToken,
            ],
        ];
    }
}
