<?php

namespace App\Http\Controllers;

use App\Models\ARTCenter;
use App\Models\Navigation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NavigationController extends Controller
{
    // Patient creates an incoming navigation request to an ART Center.
    public function store(Request $request)
    {
        $user = $request->user();

        $v = Validator::make($request->all(), [
            'art_center_id' => 'required|integer|exists:art_centers,id',
            'start_location' => 'nullable|string|max:255',
        ]);

        if ($v->fails()) {
            return response()->json(['errors' => $v->errors()], 422);
        }

        $center = ARTCenter::query()->findOrFail($request->input('art_center_id'));

        $navigation = Navigation::create([
            'user_id' => $user->id,
            'start_location' => $request->input('start_location'),
            'destination' => $center->name,
            'art_center_id' => $center->id,
        ]);

        return response()->json($navigation->load(['artCenter', 'user']), 201);
    }

    // Clinic staff: show navigation requests that do NOT yet have a pill dispense record.
    public function incoming(Request $request)
    {
        $navigations = Navigation::query()
            ->with(['user', 'artCenter'])
            ->whereDoesntHave('pillDispenses')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($navigations);
    }
}

