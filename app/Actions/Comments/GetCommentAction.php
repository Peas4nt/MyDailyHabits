<?php

namespace App\Actions\Comments;

use \App\Models\Comment;


class GetCommentAction
{
    public function execute(?int $id, int $userId, ?int $year, ?int $month)
    {
        $date = $this->resolveMonth($year, $month);

        if (!empty($id)) {
            return [
                'comment' => $this->getCommentById($id, $userId),
                'success' => true,
            ];
        }
        else {
            return [
                'comments' => $this->getCommentsByMonth($userId, $date->year, $date->$month),
                'success' => true,
            ];
        }
    }

    private function getCommentById(int $id, int $userId): ?Comment
    {
        return Comment::where('id', $id)->where('user_id', $userId)->first();
    }

    private function getCommentsByMonth(int $userId, int $year, int $month)
    {
        return Comment::getCommentsByMonth($userId, $year, $month);
    }

    private function resolveMonth(?int $year, ?int $month): \Carbon\Carbon
    {
        return ($year && $month)
            ? \Carbon\Carbon::create($year, $month, 1)
            : now();
    }
}
