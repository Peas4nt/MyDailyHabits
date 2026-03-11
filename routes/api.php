<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');


Route::post('/register', [AuthController::class, 'signupPost']);

Route::post('/login', [AuthController::class, 'signinPost']);


Route::middleware('check.token')->group(function () {
    Route::post('/logout', [AuthController::class, 'logoutPost']);
});


