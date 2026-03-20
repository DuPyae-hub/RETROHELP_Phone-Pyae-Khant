<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'nickname',
        'full_name',
        'password',
        'role_id',
        'is_verified',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_verified' => 'boolean',
            'password' => 'hashed',
        ];
    }

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function patientDispenses()
    {
        return $this->hasMany(PillDispense::class, 'patient_id');
    }

    public function staffDispenses()
    {
        return $this->hasMany(PillDispense::class, 'staff_id');
    }

    public function contactMessages()
    {
        return $this->hasMany(ContactMessage::class);
    }

    public function navigations()
    {
        return $this->hasMany(Navigation::class, 'user_id');
    }

    public function isPatient(): bool
    {
        return $this->role && strtolower($this->role->role_name) === 'patient';
    }

    public function isClinicStaff(): bool
    {
        return $this->role && strtolower($this->role->role_name) === 'clinicstaff';
    }

    public function isAdmin(): bool
    {
        return $this->role && strtolower($this->role->role_name) === 'admin';
    }
}
