<?php
// app/Models/Passenger.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Passenger extends Model
{
    // app/Models/Passenger.php

    protected $fillable = [
        'driver_id',
        'trip_id',
        'remarks',
        'date',
        'id_type',
        'id_number',
        'nationality',
        'first_name',
        'full_name',
        'visa_form_path',
    ];
    // app/Models/Passenger.php

  
    protected $dates = ['date'];

    public function driver()
    {
        return $this->belongsTo(Driver::class);
    }
    public function trip()
    {
        return $this->belongsTo(Trip::class);
    }
    

}
