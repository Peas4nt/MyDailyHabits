<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Habit extends Model
{
    protected $table = 'habits';

    protected $fillable = [
        'name',
        'goal',
        'order',
        'user_id',
    ];

    public static function getAll(int $userId)
    {
        return self::select(['id', 'name', 'goal'])->where('user_id', $userId)
            ->orderBy('order')->get();
    }
}
