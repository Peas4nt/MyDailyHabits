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
    public function signupPage()
    {
        return view('auth.signup');
    }

    public function signupPost(RegisterRequest $request, RegisterUserAction $action)
    {
        $action->execute($request->validated());

        return redirect()->route('login');
    }

    public function signinPage()
    {
        return view('auth.signin');
    }

    public function signinPost(LoginRequest $request, LoginUserAction $action)
    {
        $action->execute($request->validated(), true);

        return redirect()->route('home');
    }

    public function logout(Request $request, LogoutUserAction $action)
    {
        $action->execute($request);

        return redirect()->route('login');
    }
}
