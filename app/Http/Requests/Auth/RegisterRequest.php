<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'username' => 'required|min:3|max:20',
            'email'    => 'required|email|unique:users,email',
            'password' => [
                'required',
                'min:6',
                'regex:/[A-Z]/',
                'regex:/[0-9]/',
            ],
            'password-repeat' => 'required|same:password',
        ];
    }

    public function messages(): array
    {
        return [
            'password.regex' =>
                'Password must contain at least one uppercase letter and one number.',
        ];
    }
}
