<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Navigation extends Model
{
    use HasFactory;

    protected $table = 'navigations';

    protected $primaryKey = 'navigation_id';

    protected $fillable = [
        'user_id',
        'start_location',
        'destination',
        'art_center_id',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function artCenter()
    {
        return $this->belongsTo(ARTCenter::class, 'art_center_id');
    }

    public function pillDispenses()
    {
        return $this->hasMany(PillDispense::class, 'navigation_id');
    }
}

