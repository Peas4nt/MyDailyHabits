<?php

namespace App\Actions\Comments;

use \App\Models\Comment;

class DeleteCommentAction
{
    public function execute(int $userId, int $id)
    {
        $comment = Comment::where('user_id', $userId)
            ->where('id', $id)
            ->first();

        if ($comment) {
            $comment->delete();
            return ['success' => true,];
        }

         return ['success' => false,];
    }
}
