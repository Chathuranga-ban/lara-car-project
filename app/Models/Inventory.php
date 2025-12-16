<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Inventory extends Model
{
    protected $fillable = [
        'car_model',
        'service_type',
        'price',
        'description',
    ];
}
