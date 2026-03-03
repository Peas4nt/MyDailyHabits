<?php

namespace App\Http\Requests\Habits;

use Illuminate\Foundation\Http\FormRequest;

class HabitRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name'    => 'required',
            'goal' => 'required|integer',
        ];
    }
}
