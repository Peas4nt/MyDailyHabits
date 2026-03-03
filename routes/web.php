<?php

use App\Http\Controllers\CommentController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\HabitController;


Route::middleware('guest')->group(function () {
    Route::get('/signup', [AuthController::class, 'signupPage'])->name('registration');
    Route::post('/signup', [AuthController::class, 'signupPost'])->name('registration.post');

    Route::get('/signin', [AuthController::class, 'signinPage'])->name('login');
    Route::post('/signin', [AuthController::class, 'signinPost'])->name('login.post');
});


Route::middleware('auth')->group(function () {
    Route::get('/', [HomeController::class, 'homePage'])->name('home');
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    Route::get('/habit/{id?}', [HabitController::class, 'get'])->name('habit.get');
    Route::post('/habit', [HabitController::class, 'create'])->name('habit.create');
    Route::put('/habit/{id}', [HabitController::class, 'update'])->name('habit.update');
    Route::delete('/habit/{id}', [HabitController::class, 'delete'])->name('habit.delete');

    Route::post('/habit/status', [HabitController::class, 'changeStatus'])->name('habit.status.change');

    Route::get('/comment/{id?}', [CommentController::class, 'get'])->name('comment.get');
    Route::post('/comment', [CommentController::class, 'create'])->name('comment.create');
    Route::put('/comment/{id}', [CommentController::class, 'update'])->name('comment.update');
    Route::delete('/comment/{id}', [CommentController::class, 'delete'])->name('comment.delete');
});

