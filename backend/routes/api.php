<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ARTCenterController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\NavigationController;
use App\Http\Controllers\PillDispenseController;
use App\Http\Controllers\ResourceController;

// Public routes for the frontend
Route::post('auth/register/patient', [AuthController::class, 'registerPatient']);
Route::post('auth/register/staff', [AuthController::class, 'registerStaff']);
Route::post('auth/register/admin', [AuthController::class, 'registerAdmin']);
Route::post('auth/login', [AuthController::class, 'login']);
Route::post('auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::get('artcenters/search', [ARTCenterController::class, 'search']);
Route::get('resources', [ResourceController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    // Admin: verify ART centers + manage users/messages
    Route::middleware('role:Admin')->group(function () {
        Route::post('artcenters/{id}/verify', [ARTCenterController::class, 'verify']);
        Route::get('admin/artcenters', [ARTCenterController::class, 'listAll']);
        Route::get('admin/users', [AdminController::class, 'users']);
        Route::get('admin/messages', [AdminController::class, 'messages']);
    });

    // Patient: request navigation + receive pills
    Route::middleware('role:Patient')->group(function () {
        Route::post('navigations', [NavigationController::class, 'store']);
        Route::get('pill-dispenses/pending', [PillDispenseController::class, 'pendingForPatient']);
        Route::post('pill-dispenses/{id}/mark-received', [PillDispenseController::class, 'markReceived']);
    });

    // Clinic Staff: handle incoming navigation + mark pills as given
    Route::middleware('role:ClinicStaff')->group(function () {
        Route::get('navigations/incoming', [NavigationController::class, 'incoming']);
        Route::post('pill-dispenses/from-navigation/{navigationId}', [PillDispenseController::class, 'createFromNavigation']);
        Route::get('pill-dispenses/incoming', [PillDispenseController::class, 'incomingForStaff']);
        Route::post('pill-dispenses/{id}/mark-given', [PillDispenseController::class, 'markGiven']);
    });
});

