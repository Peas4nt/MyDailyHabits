<?php

namespace App\Actions\Comments;

use \App\Models\Comment;

class UpdateCommentAction
{
    public function execute(array $commentData, int $userId, int $id)
    {
        $comment = Comment::where('id', $id)->where('user_id', $userId)->first();

        if ($comment) {
            $comment->text = $commentData['text'];
            $comment->save();

            return [
                "success" => true,
            ];
        }

        return [
            "success" => false,
        ];
    }
}
