<?php

namespace Database\Seeders;

use App\Models\ARTCenter;
use App\Models\ResourceLibrary;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class RetroHelpDemoSeeder extends Seeder
{
    public function run(): void
    {
        // Roles
        $patientRole = Role::firstOrCreate(['role_name' => 'Patient']);
        $staffRole = Role::firstOrCreate(['role_name' => 'ClinicStaff']);
        $adminRole = Role::firstOrCreate(['role_name' => 'Admin']);

        // Demo users (password is plain: "password" for quick testing).
        $patient = User::updateOrCreate(
            ['nickname' => 'patient1'],
            [
                'full_name' => null,
                'password' => Hash::make('password'),
                'role_id' => $patientRole->id,
                'is_verified' => true,
            ]
        );

        $staff = User::updateOrCreate(
            ['nickname' => 'staff1'],
            [
                'full_name' => 'Clinic Staff 1',
                'password' => Hash::make('password'),
                'role_id' => $staffRole->id,
                'is_verified' => true,
            ]
        );

        $admin = User::updateOrCreate(
            ['nickname' => 'admin1'],
            [
                'full_name' => null,
                'password' => Hash::make('password'),
                'role_id' => $adminRole->id,
                'is_verified' => true,
            ]
        );

        // ART Centers (include township/area for privacy-first search)
        ARTCenter::updateOrCreate(
            ['name' => 'ART Center A'],
            [
                'latitude' => null,
                'longitude' => null,
                'contact_no' => '09-00000001',
                'township' => 'Yangon',
                'area' => 'Downtown',
                'is_verified' => true,
            ]
        );

        ARTCenter::updateOrCreate(
            ['name' => 'ART Center B'],
            [
                'latitude' => null,
                'longitude' => null,
                'contact_no' => '09-00000002',
                'township' => 'Mandalay',
                'area' => 'Aungmyaythazan',
                'is_verified' => true,
            ]
        );

        // Unverified demo center (should not show up in public patient search)
        ARTCenter::updateOrCreate(
            ['name' => 'ART Center C'],
            [
                'latitude' => null,
                'longitude' => null,
                'contact_no' => '09-00000003',
                'township' => 'Naypyidaw',
                'area' => 'Zabuthiri',
                'is_verified' => false,
            ]
        );

        // Resource library
        ResourceLibrary::updateOrCreate(
            ['title' => 'What is ART?'],
            [
                'category' => 'Basics',
                'content' => 'ART stands for Antiretroviral Therapy. Demo content.',
            ]
        );

        ResourceLibrary::updateOrCreate(
            ['title' => 'Medication Tips'],
            [
                'category' => 'Care',
                'content' => 'Demo tips for taking medication consistently and safely.',
            ]
        );
    }
}

