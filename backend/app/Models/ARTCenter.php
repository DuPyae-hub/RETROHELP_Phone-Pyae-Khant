<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ARTCenter extends Model
{
    use HasFactory;

    protected $table = 'art_centers';

    protected $fillable = [
        'name',
        'latitude',
        'longitude',
        'contact_no',
        'township',
        'area',
        'is_verified',
    ];
}

