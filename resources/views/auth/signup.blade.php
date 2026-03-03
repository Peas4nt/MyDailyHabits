@extends('layouts.auth')


@section('content')
<div class="w-full max-w-sm bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">

    <h1 class="text-2xl font-semibold mb-6 text-center">
        Create account
    </h1>

    <form action="{{ route('registration.post') }}" method="POST" class="space-y-4">
        @csrf
        <input
            type="text"
            placeholder="Username"
            value="{{ old('username') }}"
            name="username"
            class="w-full px-4 py-2 rounded-lg border
                 border-gray-300 dark:border-zinc-700
                 bg-transparent focus:outline-none focus:ring-2
                 focus:ring-indigo-500" />

        <input
            type="email"
            placeholder="Email"
            value="{{ old('email') }}"
            name="email"
            class="w-full px-4 py-2 rounded-lg border
                 border-gray-300 dark:border-zinc-700
                 bg-transparent focus:outline-none focus:ring-2
                 focus:ring-indigo-500" />

        <input
            type="password"
            placeholder="Password"
            name="password"
            class="w-full px-4 py-2 rounded-lg border
                 border-gray-300 dark:border-zinc-700
                 bg-transparent focus:outline-none focus:ring-2
                 focus:ring-indigo-500" />

        <input
            type="password"
            placeholder="Repeat Password"
            name="password-repeat"
            class="w-full px-4 py-2 rounded-lg border
                 border-gray-300 dark:border-zinc-700
                 bg-transparent focus:outline-none focus:ring-2
                 focus:ring-indigo-500" />

        @if ($errors->any())
        <div class="rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-600 dark:text-red-400">
            <ul class="space-y-1">
                @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
        @endif

        <button
            type="submit"
            class="w-full py-2 rounded-lg bg-indigo-600 text-white
                 hover:bg-indigo-500 transition font-medium">
            Sign up
        </button>

        <p class="text-sm text-gray-600 dark:text-zinc-400 text-center">
            Already have an account?
            <a href="{{ route('login') }}"
                class="text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                Sign in
            </a>
        </p>
    </form>

</div>
@endsection
