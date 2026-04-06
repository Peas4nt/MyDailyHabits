<?php

namespace App\Http\Controllers;

use App\Actions\Home\ShowHomePageAction;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;


class HomeController extends Controller
{
    public function homeGet(Request $request, ShowHomePageAction $action)
    {
        $userId = Auth::id();

        $year = $request->query('year');
        $month = $request->query('month');

        return $action->execute($userId, $year, $month);
    }
}
