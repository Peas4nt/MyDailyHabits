<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\HabitController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\CommentController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');


Route::post('/register', [AuthController::class, 'signupPost'])->name('signup');

Route::post('/login', [AuthController::class, 'signinPost'])->name('signin');


Route::middleware('check.token')->group(function () {
    Route::post('/logout', [AuthController::class, 'logoutPost'])->name('logout');

    Route::get('/home', [HomeController::class, 'homeGet'])->name('home');


    Route::post('/habit', [HabitController::class, 'create'])->name('habit.create');
    Route::put('/habit/{id}', [HabitController::class, 'update'])->name('habit.update');
    Route::delete('/habit/{id}', [HabitController::class, 'delete'])->name('habit.delete');
    Route::post('/habit/change-status', [HabitController::class, 'changeStatus'])->name('habit.changeStatus');
    Route::post('/habit/order', [HabitController::class, 'changeOrder'])->name('habit.changeOrder');


    Route::get('/comment/{id?}', [CommentController::class, 'get'])->name('comment.get');
    Route::post('/comment', [CommentController::class, 'create'])->name('comment.create');
    Route::put('/comment/{id}', [CommentController::class, 'update'])->name('comment.update');
    Route::delete('/comment/{id}', [CommentController::class, 'delete'])->name('comment.delete');
});


