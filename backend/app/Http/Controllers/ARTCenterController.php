<?php

namespace App\Http\Controllers;

use App\Models\ARTCenter;
use Illuminate\Http\Request;

class ARTCenterController extends Controller
{
    public function listAll()
    {
        return response()->json(ARTCenter::query()->orderBy('id', 'desc')->get());
    }

    public function verify(Request $request, int $id)
    {
        $center = ARTCenter::query()->findOrFail($id);
        $center->is_verified = (bool) $request->input('is_verified');
        $center->save();

        return response()->json(['success' => true, 'is_verified' => $center->is_verified]);
    }

    public function search(Request $request)
    {
        $q = (string) $request->input('q', '');

        // Privacy-first finder: search by township/area only.
        $like = '%' . $q . '%';

        $results = ARTCenter::query()
            ->where('is_verified', true)
            ->where(function ($query) use ($like) {
                $query->where('township', 'like', $like)
                    ->orWhere('area', 'like', $like);
            })
            ->orderBy('id', 'desc')
            ->get();

        return response()->json($results);
    }
}

