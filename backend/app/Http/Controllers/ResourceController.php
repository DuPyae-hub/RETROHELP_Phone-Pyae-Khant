<?php

namespace App\Http\Controllers;

use App\Models\ResourceLibrary;

class ResourceController extends Controller
{
    public function index()
    {
        $items = ResourceLibrary::query()
            ->orderBy('id', 'desc')
            ->limit(20)
            ->get();

        return response()->json($items);
    }
}

