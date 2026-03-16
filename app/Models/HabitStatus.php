<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class HabitStatus extends Model
{
    use HasFactory;
    protected $table = 'habit_statuses';

    protected $fillable = [
        'habit_id',
        'date',
        'status'
    ];
}
