<?php

namespace App\Http\Controllers;

use App\Models\Navigation;
use App\Models\PillDispense;
use Illuminate\Http\Request;

class PillDispenseController extends Controller
{
    // Clinic Staff view: list pill dispenses ready for "Given"
    public function incomingForStaff(Request $request)
    {
        $user = $request->user();

        $rows = PillDispense::query()
            ->with(['patient', 'staff', 'artCenter', 'navigation'])
            ->where('staff_id', $user->id)
            ->where('status', 'Received')
            ->orderBy('dispense_date', 'desc')
            ->get();

        return response()->json($rows);
    }

    // Patient view: list pill dispenses pending "Receive Pill"
    public function pendingForPatient(Request $request)
    {
        $user = $request->user();

        $rows = PillDispense::query()
            ->with(['patient', 'staff', 'artCenter', 'navigation'])
            ->where('patient_id', $user->id)
            ->where('status', 'Pending')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($rows);
    }

    // Clinic Staff action: create a pending pill dispense from a patient's navigation request.
    public function createFromNavigation(Request $request, int $navigationId)
    {
        $staff = $request->user();

        $navigation = Navigation::with('artCenter')->query()->findOrFail($navigationId);

        $exists = PillDispense::query()
            ->where('navigation_id', $navigation->navigation_id)
            ->exists();

        if ($exists) {
            abort(409, 'Pill dispense already exists for this navigation.');
        }

        $pill = PillDispense::query()->create([
            'patient_id' => $navigation->user_id,
            'staff_id' => $staff->id,
            'status' => 'Pending',
            'dispense_date' => null,
            'art_center_id' => $navigation->art_center_id,
            'navigation_id' => $navigation->navigation_id,
        ]);

        return response()->json(
            $pill->load(['patient', 'staff', 'artCenter', 'navigation']),
            201
        );
    }

    // Staff action: mark "Given" (Received -> Given)
    public function markGiven(Request $request, int $id)
    {
        $user = $request->user();

        $row = PillDispense::with(['staff'])->findOrFail($id);

        if ((int) $row->staff_id !== (int) $user->id) {
            abort(403, 'Unauthorized.');
        }

        if ($row->status !== 'Received') {
            abort(409, 'Invalid pill status transition.');
        }

        $row->status = 'Given';
        $row->dispense_date = now();
        $row->save();

        return response()->json(['success' => true, 'status' => $row->status]);
    }

    // Patient action: mark "Received" (Pending -> Received)
    public function markReceived(Request $request, int $id)
    {
        $user = $request->user();

        $row = PillDispense::with(['patient'])->findOrFail($id);

        if ((int) $row->patient_id !== (int) $user->id) {
            abort(403, 'Unauthorized.');
        }

        if ($row->status !== 'Pending') {
            abort(409, 'Invalid pill status transition.');
        }

        $row->status = 'Received';
        $row->dispense_date = now();
        $row->save();

        return response()->json(['success' => true, 'status' => $row->status]);
    }
}

