<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DailyHabits2</title>


    <script>
        const theme = localStorage.getItem("theme");

        if (
            theme === "dark" ||
            (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)
        ) {
            document.documentElement.classList.add("dark");
        }
    </script>

    @vite('resources/js/app.js')
    @vite('resources/css/app.css')

</head>

<body class="h-screen bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-gray-100">

    <!-- Navbar -->
    <nav class="flex items-center justify-between px-4 py-3 border-b border-gray-300 dark:border-zinc-700">
        <!-- Left: Logo -->
        <a href="{{ route('home') }}"
            class="text-lg font-semibold text-gray-800 dark:text-zinc-100">
            DailyHabits2
        </a>

        <!-- Right -->
        <div class="flex items-center gap-3">
            <!-- Theme toggle -->
            <button
                id="themeToggle"
                class="flex items-center gap-2 px-3 py-2 rounded-md border
                   border-gray-300 dark:border-zinc-700
                   text-sm text-gray-700 dark:text-zinc-300
                   hover:bg-gray-100 dark:hover:bg-zinc-800 transition">
                Theme
            </button>

            <!-- Profile -->
            <a href=""
                class="px-3 py-2 rounded-md text-sm font-medium
                  text-gray-700 dark:text-zinc-300
                  hover:bg-gray-100 dark:hover:bg-zinc-800 transition">
                {{ Illuminate\Support\Facades\Auth::user()->username }}
            </a>

            <!-- Logout -->
            <form action="{{ route('logout') }}" method="POST">
                @csrf
                <button
                    type="submit"
                    class="px-3 py-2 rounded-md text-sm font-medium
                       text-red-600 dark:text-red-400
                       hover:bg-red-50 dark:hover:bg-red-500/10 transition">
                    Logout
                </button>
            </form>
        </div>
    </nav>


    <!-- Page -->
    <main class="flex items-center justify-center static">
        @yield('content')
    </main>
</body>

</html>
