<?php

use App\Models\User;

test('user can register', function () {
    $response = $this->post(route('registration.post'), [
        'username' => 'john',
        'email' => 'john@example.com',
        'password' => 'Password1',
        'password-repeat' => 'Password1',
    ]);

    $response->assertRedirect(route('login'));
    $this->assertDatabaseHas('users', [
        'email' => 'john@example.com',
    ]);
});

test('user can login', function () {
    $user = User::factory()->create([
        'password' => bcrypt('password'),
    ]);

    $response = $this->post(route('login.post'), [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $response->assertRedirect(route('home'));
    $this->assertAuthenticatedAs($user);
});

test('user can logout', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->post(route('logout'));

    $response->assertRedirect(route('login'));
    $this->assertGuest();
});

