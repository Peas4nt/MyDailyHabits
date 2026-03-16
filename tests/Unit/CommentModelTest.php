<?php

use App\Models\Comment;
use App\Models\User;

test('getCommentsByMonth returns only comments for given user and month', function () {
    $user = User::factory()->create();
    $otherUser = User::factory()->create();

    Comment::factory()->create([
        'user_id' => $user->id,
        'date' => '2026-03-10',
    ]);

    Comment::factory()->create([
        'user_id' => $otherUser->id,
        'date' => '2026-03-10',
    ]);

    $results = Comment::getCommentsByMonth($user->id, 2026, 3);

    expect($results)->toHaveCount(1);
    expect($results[0]->user_id)->toBe($user->id);
});

