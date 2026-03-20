<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ResourceLibrary extends Model
{
    use HasFactory;

    protected $table = 'resource_libraries';

    protected $fillable = [
        'title',
        'content',
        'category',
    ];
}

