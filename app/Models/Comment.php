<?php

namespace App\Models;

use \Illuminate\Support\Facades\DB;
use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    protected $fillable = ['text', 'user_id', 'date'];

    public static function getCommentsByMonth(int $userId, int $year, int $month)
    {
        return DB::select(
            "SELECT *
            FROM comments
            WHERE user_id = ?
            AND DATE_PART('year', date) = ?
            AND DATE_PART('month', date) = ?
            ORDER BY created_at DESC",
            [$userId, $year, $month]
        );
    }
}
