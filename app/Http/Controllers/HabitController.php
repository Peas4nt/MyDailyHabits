<?php

namespace App\Http\Controllers;

use App\Actions\Habits\CreateHabitAction;
use App\Actions\Habits\GetHabitAction;
use App\Actions\Habits\SetHabitStatusAction;
use App\Actions\Habits\UpdateHabitAction;
use App\Actions\Habits\DeleteHabitAction;
use App\Actions\Habits\UpdateHabitsOrdersAction;
use App\Http\Requests\Habits\HabitRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class HabitController extends Controller
{
    public function get(GetHabitAction $action, ?int $id)
    {
        $userId = Auth::id();

        return response()->json($action->execute($userId, $id));
    }

    public function create(HabitRequest $request, CreateHabitAction $action)
    {
        $userId = Auth::id();
        $habitsData = $request->validated();

        return response()->json($action->execute($habitsData, $userId));
    }

    public function update(HabitRequest $request, UpdateHabitAction $action, int $id)
    {
        // Logic to update an existing habit
        $userId = Auth::id();
        $habitsData = $request->validated();

        return response()->json($action->execute($habitsData, $userId, $id));
    }

    public function delete(DeleteHabitAction $action, int $id)
    {
        // Logic to delete a habit
        $userId = Auth::id();

        return response()->json($action->execute($userId, $id));
    }

    public function changeStatus(Request $request, SetHabitStatusAction $action)
    {
        $data = $request->all();

        return response()->json($action->execute($data));
    }

    public function changeOrder(Request $request, UpdateHabitsOrdersAction $action)
    {
        $userId = Auth::id();
        $data = $request->all();

        return response()->json($action->execute($userId, $data));
    }
}
