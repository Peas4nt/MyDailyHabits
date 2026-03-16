<?php

use App\Models\Comment;
use App\Models\User;

test('user can create comment', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->postJson(route('comment.create'), [
        'text' => 'My comment',
        'date' => '2026-03-01',
    ]);

    $response->assertOk()
        ->assertJsonPath('success', true);

    $this->assertDatabaseHas('comments', [
        'user_id' => $user->id,
        'text' => 'My comment',
        'date' => '2026-03-01',
    ]);
});

test('user can get comments for month', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    Comment::factory()->create([
        'user_id' => $user->id,
        'date' => '2026-03-10',
    ]);

    $response = $this->getJson('/comment?year=2026&month=3');

    $response->assertOk()
        ->assertJsonPath('success', true)
        ->assertJsonCount(1, 'comments');
});

test('user can update comment', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $comment = Comment::factory()->create(['user_id' => $user->id]);

    $response = $this->putJson(route('comment.update', $comment->id), [
        'text' => 'Updated comment',
    ]);

    $response->assertOk()
        ->assertJsonPath('success', true);

    $this->assertDatabaseHas('comments', [
        'id' => $comment->id,
        'text' => 'Updated comment',
    ]);
});

test('user can delete comment', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $comment = Comment::factory()->create(['user_id' => $user->id]);

    $response = $this->deleteJson(route('comment.delete', $comment->id));

    $response->assertOk()
        ->assertJsonPath('success', true);

    $this->assertDatabaseMissing('comments', [
        'id' => $comment->id,
    ]);
});

