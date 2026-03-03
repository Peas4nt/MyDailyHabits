@extends('layouts.main')

@section('content')
    <div class="flex flex-col container">


        <div class="mb-8">
            <!-- <h1 class="text-7xl">HOME</h1>
                                                            <p class="">description</p> -->
        </div>

        <div class="flex justify-center mb-2">
            <!-- Prev -->
            <a href="{{ $previousMonthUrl }}"
                class="w-10 h-10 flex items-center justify-center
               rounded-xl
               bg-transparent
               border border-gray-200 dark:border-zinc-700
               text-gray-600 dark:text-gray-300
               hover:bg-gray-100 dark:hover:bg-zinc-700
               hover:text-gray-900 dark:hover:text-white
               transition duration-200 ease-in-out">

                <i class="fa-solid fa-angle-left"></i>
            </a>

            <!-- Title -->
            <h2 class="text-2xl font-semibold text-gray-800 dark:text-gray-100 w-60 text-center">
                {{ $month['name'] }}, {{ $year }}
            </h2>

            <!-- Next -->
            <a href="{{ $nextMonthUrl }}"
                class="w-10 h-10 flex items-center justify-center
               rounded-xl
               bg-transparent
               border border-gray-200 dark:border-zinc-700
               text-gray-600 dark:text-gray-300
               hover:bg-gray-100 dark:hover:bg-zinc-700
               hover:text-gray-900 dark:hover:text-white
               transition duration-200 ease-in-out">

                <i class="fa-solid fa-angle-right"></i>
            </a>
        </div>

        <div class="rounded-lg border border-gray-300 dark:border-zinc-700 overflow-hidden mb-2">
            <table class="w-full border-collapse">
                <thead class="border-b border-gray-300 dark:border-zinc-700">
                    <tr>
                        <th rowspan="2" class="px-4 py-2 w-50">
                            Habits
                        </th>

                        @foreach ($days as $day)
                            <th data-cell-date="{{ $day['date'] }}"
                                class="text-center w-9 border-b border-r border-l border-gray-300 dark:border-zinc-700 ">
                                {{ $day['weekday_short'] }}
                            </th>
                        @endforeach

                        <th rowspan="2" class="px-4 py-2 w-30 border-b border-gray-300 dark:border-zinc-700">
                            Achieved
                        </th>
                        <th rowspan="2" class="px-4 py-2 w-30 border-b border-r border-gray-300 dark:border-zinc-700">
                            Goals
                        </th>

                    </tr>

                    <tr>
                        @foreach ($days as $day)
                            <th data-cell-date="{{ $day['date'] }}"
                                class="text-center border-b border-r border-l border-gray-300 dark:border-zinc-700">
                                {{ $day['day'] }}
                            </th>
                        @endforeach
                    </tr>
                </thead>

                <tbody id="habitsTable">
                    @foreach ($habits as $habit)
                        <tr>
                            <td class="group relative px-4 py-2 border-t border-gray-300 dark:border-zinc-700">
                                <span class="group-hover:opacity-0 transition-opacity">
                                    {{ $habit['name'] }}
                                </span>

                                <div
                                    class="hidden group-hover:flex absolute inset-0 items-center justify-center bg-inherit">
                                    <button data-habit-id="{{ $habit['id'] }}"
                                        class="text-blue-600 hover:text-blue-500 edit-habit-btn">
                                        <i class="fa-solid fa-pen-to-square"></i>
                                    </button>
                                    <button data-habit-id="{{ $habit['id'] }}"
                                        class="ml-4 text-red-600 hover:text-red-400 delete-habit-btn">
                                        <i class="fa-solid fa-trash"></i>
                                    </button>
                                </div>
                            </td>

                            @foreach ($habitsStatuses[$habit['id']] as $status)
                                <td data-cell-date="{{ $status['date'] }}"
                                    class="text-center w-9 border-t border-r border-l border-gray-300 dark:border-zinc-700">
                                    <form class="status-form w-8">
                                        @csrf
                                        <input type="hidden" name="habit_id" value="{{ $habit['id'] }}" />
                                        <input type="hidden" name="date" value="{{ $status['date'] }}" />
                                        <input type="hidden" name="status" value="{{ $status['status'] }}" />

                                        <span data-icon="planned" class="hidden"><i
                                                class="fa-solid fa-hourglass"></i></span>
                                        <span data-icon="done" class="hidden"><i class="fa-solid fa-check"></i></span>
                                    </form>
                                </td>
                            @endforeach

                            <td data-cell="achieved"
                                class="px-4 py-2 border-t border-gray-300 dark:border-zinc-700 text-center">
                                0
                            </td>
                            <td data-cell="goal"
                                class="px-4 py-2 border-t border-gray-300 dark:border-zinc-700 text-center">
                                {{ $habit['goal'] }}
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

        </div>

        <div>
            <button id="openHabitModal"
                class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-500 transition">
                <span class="w-8"><i class="fa-solid fa-plus"></i></span> New habit
            </button>
        </div>


        <!-- Comments List -->
        <div class="mt-10">

            <h3 class="text-xl mb-4 font-semibold">
                Yours Comments
            </h3>

            <!-- Comment Form -->
            <div class="mb-6">
                <form id="comment-form">
                    @csrf
                    <input type="hidden" name="date" value="{{ $year }}-{{ $month['id'] }}-01" />
                    <div class="mb-3">
                        <textarea name="comment" rows="4" placeholder="Write your comment..."
                            class="w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700  bg-white dark:bg-zinc-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"></textarea>
                    </div>

                    <div class="flex justify-end">
                        <button type="submit"
                            class="px-4 py-2 bg-indigo-600 text-white rounded-md
                       hover:bg-indigo-500 transition">
                            Post comment
                        </button>
                    </div>
                </form>
            </div>

            <div class="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 items-start auto-rows-max">
                <!-- Comments List -->

                @foreach ($comments as $comment)
                    <div
                        class="comment-item group relative p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-sm hover:shadow-md transition-all duration-200">

                        <!-- Top meta -->
                        <div class="flex justify-between items-start mb-3">
                            <div class="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                                <div>
                                    {{ \Carbon\Carbon::parse($comment->created_at)->format('M j, Y · H:i') }}
                                </div>
                                @if ($comment->created_at != $comment->updated_at)
                                    <div class="text-gray-400 dark:text-gray-500">
                                        Edited {{ \Carbon\Carbon::parse($comment->updated_at)->format('M j, Y · H:i') }}
                                    </div>
                                @endif
                            </div>

                            <!-- Actions appear on hover -->
                            <div class="opacity-0 group-hover:opacity-100 transition flex gap-2">

                                <button type="button" class="edit-comment-btn text-blue-600 hover:text-blue-500 text-sm">
                                    <i class="fa-solid fa-pen"></i>
                                </button>

                                <form class="delete-comment-form">
                                    <input type="hidden" name="comment_id" value="{{ $comment->id }}" />
                                    <button type="submit" class=" text-red-600 hover:text-red-400 text-sm">
                                        <i class="fa-solid fa-trash"></i>
                                    </button>
                                </form>

                            </div>
                        </div>

                        <!-- Content -->
                        <div
                            class="comment-content text-gray-800 dark:text-gray-200 text-sm leading-relaxed wrap-break-words">
                            <span class="whitespace-pre-wrap">{{ $comment->text }}</span>
                        </div>

                        <!-- Hidden edit form -->
                        <div class="comment-edit hidden mt-3">
                            <form class="comment-edit-form">
                                @csrf
                                <input type="hidden" name="comment_id" value="{{ $comment->id }}" />
                                <textarea name="text"
                                    class="edit-textarea w-full p-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    rows="4"></textarea>

                                <div class="flex justify-end gap-2 mt-2">
                                    <button type="button"
                                        class="cancel-edit px-3 py-1 text-sm rounded-md border border-gray-300 dark:border-zinc-600">
                                        Cancel
                                    </button>

                                    <button type="submit"
                                        class="save-edit px-3 py-1 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-500">
                                        Save
                                    </button>
                                </div>
                            </form>
                        </div>

                    </div>
                @endforeach
            </div>

        </div>
    </div>



    <div id="habitModal" class="fixed inset-0 bg-black/40 hidden items-center justify-center z-50 transition">

        <div class="bg-white dark:bg-zinc-900 w-full max-w-md rounded-xl p-6 shadow-lg">
            <h2 class="text-xl font-semibold mb-4" id="habitModalTitle">Create habit</h2>

            <!-- Errors -->
            <div id="habitErrors"
                class="hidden mb-3 rounded-md bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-600 dark:text-red-400">
            </div>

            <form id="habitForm" class="space-y-4">
                @csrf
                <input type="hidden" name="habit_id" value="" />
                <input type="text" name="name" placeholder="Habit name" required
                    class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-indigo-500">

                <input type="number" name="goal" placeholder="Daily goal" required
                    class="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-indigo-500">

                <div class="flex justify-end gap-2 pt-2">
                    <button type="button" id="closeHabitModal"
                        class="px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-700 curson-pointer hover:bg-gray-100 dark:hover:bg-zinc-800 transition">
                        Cancel
                    </button>

                    <button type="submit"
                        class="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-500 curson-pointer transition">
                        Confirm
                    </button>
                </div>
            </form>
        </div>
    </div>


    <div id="confirmModal" class="fixed inset-0 bg-black/40 hidden items-center justify-center z-50 transition">

        <div class="bg-white dark:bg-zinc-900 w-full max-w-md rounded-xl p-6 shadow-lg">
            <h2 class="text-xl font-semibold mb-4" id="confirmModalTitle">Confirm modal</h2>

            <!-- Errors -->
            <div id="confirmErrorsBox"
                class="hidden mb-3 rounded-md bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-600 dark:text-red-400">
            </div>

            <form id="confirmForm" class="space-y-4">
                @csrf
                <input type="hidden" name="entity_id" value="" />
                <div class="flex justify-end gap-2 pt-2">
                    <button type="button" id="confirmCloseModal"
                        class="px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-700 curson-pointer hover:bg-gray-100 dark:hover:bg-zinc-800 transition">
                        Cancel
                    </button>

                    <button type="submit"
                        class="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-500 curson-pointer transition">
                        Confirm
                    </button>
                </div>
            </form>
        </div>
    </div>

    @vite('resources/js/pages/home.js')
@endsection
