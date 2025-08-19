<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VisaForm extends Model
{
    protected $fillable = [
        'passenger_id', 'image_path'
    ];

    public function passenger()
    {
        return $this->belongsTo(Passenger::class);
    }
}