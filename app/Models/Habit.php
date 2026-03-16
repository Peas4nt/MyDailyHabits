<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Habit extends Model
{
    use HasFactory;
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
