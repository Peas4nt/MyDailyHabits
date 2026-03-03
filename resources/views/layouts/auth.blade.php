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
    <nav class="h-1/12 flex justify-end items-center px-4">
        <button
            id="themeToggle"
            class="text-sm px-3 py-1 rounded-md border border-gray-300 dark:border-zinc-700
             hover:bg-gray-200 dark:hover:bg-zinc-800 transition">
            Toggle theme
        </button>
    </nav>

    <!-- Page -->
    <main class="flex items-center justify-center h-11/12">
        @yield('content')
    </main>
</body>

</html>
