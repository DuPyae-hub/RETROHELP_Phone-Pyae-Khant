<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PillDispense extends Model
{
    use HasFactory;

    protected $table = 'pill_dispenses';

    protected $primaryKey = 'dispense_id';

    protected $fillable = [
        'patient_id',
        'staff_id',
        'status',
        'dispense_date',
        'art_center_id',
        'navigation_id',
    ];

    public function patient()
    {
        return $this->belongsTo(User::class, 'patient_id');
    }

    public function staff()
    {
        return $this->belongsTo(User::class, 'staff_id');
    }

    public function artCenter()
    {
        return $this->belongsTo(ARTCenter::class, 'art_center_id');
    }

    public function navigation()
    {
        return $this->belongsTo(Navigation::class, 'navigation_id');
    }
}

