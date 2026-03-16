<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Comment extends Model
{
    use HasFactory;
    protected $fillable = ['text', 'user_id', 'date'];

    public static function getCommentsByMonth(int $userId, int $year, int $month)
    {
        return self::where('user_id', $userId)
            ->whereYear('date', $year)
            ->whereMonth('date', $month)
            ->orderByDesc('created_at')
            ->get();
    }
}
