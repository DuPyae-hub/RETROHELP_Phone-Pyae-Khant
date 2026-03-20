<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function users(Request $request)
    {
        $users = User::with('role')->orderBy('id', 'desc')->get();

        return response()->json($users);
    }

    public function messages(Request $request)
    {
        $messages = ContactMessage::query()
            ->with(['user', 'user.role'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($messages);
    }
}

