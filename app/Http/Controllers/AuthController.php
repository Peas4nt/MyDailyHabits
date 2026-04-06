<?php

namespace App\Http\Controllers;

use App\Actions\Auth\RegisterUserAction;
use App\Actions\Auth\LoginUserAction;
use App\Actions\Auth\LogoutUserAction;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function signupPost(RegisterRequest $request, RegisterUserAction $action)
    {
        return response()->json($action->execute($request->validated()));
    }

    public function signinPost(LoginRequest $request, LoginUserAction $action)
    {
        return response()->json($action->execute($request->validated(), true));
    }

    public function logoutPost(Request $request, LogoutUserAction $action)
    {
        return $action->execute($request);
    }
}
