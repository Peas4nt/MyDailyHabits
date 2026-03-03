<?php

namespace App\Actions\Comments;

use \App\Models\Comment;

class CreateCommentAction
{
    public function execute(array $commentData, int $userId)
    {
        Comment::create([
            'text' => $commentData['text'],
            'date' => $commentData['date'],
            'user_id' => $userId,
        ]);

        return [
            "success" => true,
        ];
    }
}
