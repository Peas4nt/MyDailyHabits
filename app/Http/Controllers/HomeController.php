<?php

namespace App\Http\Controllers;

use App\Actions\Home\ShowHomePageAction;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;


class HomeController extends Controller
{
    public function homePage(Request $request, ShowHomePageAction $action)
    {
        $userId = Auth::id();

        $year = $request->query('year');
        $month = $request->query('month');

        return view('main.home', $action->execute($userId, $year, $month));
    }
}
