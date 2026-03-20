<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function registerPatient(Request $request)
    {
        $v = Validator::make($request->all(), [
            // TC1: Patient identity is `nickname`. No emails/real names allowed.
            'nickname' => 'required|string|unique:users,nickname',
            'password' => 'required|string|min:6',

            'full_name' => 'prohibited',
            'email' => 'prohibited',
        ]);

        if ($v->fails()) {
            return response()->json(['errors' => $v->errors()], 422);
        }

        $role = Role::firstOrCreate(['role_name' => 'Patient']);

        $user = User::create([
            'nickname' => $request->nickname,
            'password' => Hash::make($request->password),
            'role_id' => $role->id,
            'is_verified' => true,
        ]);

        $token = $user->createToken('retrohelp-api-token')->plainTextToken;

        return response()->json(['token' => $token, 'role' => $role->role_name]);
    }

    public function registerStaff(Request $request)
    {
        $v = Validator::make($request->all(), [
            'full_name' => 'required|string|max:255',
            'password' => 'required|string|min:6',
            'clinic_verification_code' => 'required|string',
            // Nickname is optional for staff (we still allow it if provided).
            'nickname' => 'nullable|string|unique:users,nickname',
        ]);

        if ($v->fails()) {
            return response()->json(['errors' => $v->errors()], 422);
        }

        if ($request->clinic_verification_code !== env('CLINIC_VERIFICATION_CODE', 'secret-code')) {
            return response()->json(['error' => 'Invalid clinic verification code'], 403);
        }

        $role = Role::firstOrCreate(['role_name' => 'ClinicStaff']);

        $user = User::create([
            'nickname' => $request->input('nickname'),
            'full_name' => $request->full_name,
            'password' => Hash::make($request->password),
            'role_id' => $role->id,
            'is_verified' => true,
        ]);

        $token = $user->createToken('retrohelp-api-token')->plainTextToken;

        return response()->json(['token' => $token, 'role' => $role->role_name]);
    }

    public function registerAdmin(Request $request)
    {
        $v = Validator::make($request->all(), [
            'nickname' => 'required|string|unique:users,nickname',
            'password' => 'required|string|min:6',
            'admin_verification_code' => 'required|string',
        ]);

        if ($v->fails()) {
            return response()->json(['errors' => $v->errors()], 422);
        }

        if ($request->admin_verification_code !== env('ADMIN_VERIFICATION_CODE', 'admin-code')) {
            return response()->json(['error' => 'Invalid admin verification code'], 403);
        }

        $role = Role::firstOrCreate(['role_name' => 'Admin']);

        $user = User::create([
            'nickname' => $request->nickname,
            'password' => Hash::make($request->password),
            'role_id' => $role->id,
            'is_verified' => true,
        ]);

        $token = $user->createToken('retrohelp-api-token')->plainTextToken;

        return response()->json(['token' => $token, 'role' => $role->role_name]);
    }

    public function login(Request $request)
    {
        $v = Validator::make($request->all(), [
            'identifier' => 'required|string',
            'password' => 'required|string',
        ]);

        if ($v->fails()) {
            return response()->json(['errors' => $v->errors()], 422);
        }

        $user = User::query()
            ->where('nickname', $request->identifier)
            ->orWhere('full_name', $request->identifier)
            ->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json(['error' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('retrohelp-api-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'role' => $user->role?->role_name,
        ]);
    }

    public function logout(Request $request)
    {
        if ($request->user() && $request->user()->currentAccessToken()) {
            $request->user()->currentAccessToken()->delete();
        }

        return response()->json(['message' => 'Logged out']);
    }
}

