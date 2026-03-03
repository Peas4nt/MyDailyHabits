<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HabitStatus extends Model
{
    protected $table = 'habit_statuses';

    protected $fillable = [
        'habit_id',
        'date',
        'status'
    ];
}
