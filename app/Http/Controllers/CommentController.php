<?php

namespace App\Http\Controllers;

use App\Actions\Comments\CreateCommentAction;
use App\Actions\Comments\DeleteCommentAction;
use App\Actions\Comments\GetCommentAction;
use App\Actions\Comments\UpdateCommentAction;
use App\Http\Requests\Comments\CommentRequest;
use App\Http\Requests\Comments\CreateCommentRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function get(GetCommentAction $action, Request $request, ?int $id = null)
    {
        $userId = Auth::id();

        $year = $request->query('year');
        $month = $request->query('month');

        return response()->json($action->execute($id, $userId, $year, $month));
    }

    public function create(CreateCommentRequest $request, CreateCommentAction $action)
    {
        $userId = Auth::id();
        $commentData = $request->validated();

        return response()->json($action->execute($commentData, $userId));
    }

    public function update(CommentRequest $request, UpdateCommentAction $action, int $id)
    {
        $userId = Auth::id();
        $commentData = $request->validated();

        return response()->json($action->execute($commentData, $userId, $id));
    }

    public function delete(DeleteCommentAction $action, int $id)
    {
        $userId = Auth::id();

        return response()->json($action->execute($userId, $id));
    }
}
