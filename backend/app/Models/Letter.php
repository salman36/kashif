<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Letter extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'driver_id', 'company_id', 'type', 'file_path', 'qr_code_path', 'public_url'
    ];

    public function driver()
    {
        return $this->belongsTo(Driver::class);
    }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function passengers()
    {
        return $this->belongsToMany(Passenger::class);
    }

    public function getFileNameAttribute()
    {
        return "{$this->company->name}_{$this->driver->full_name}_{$this->driver->car_number}";
    }
}