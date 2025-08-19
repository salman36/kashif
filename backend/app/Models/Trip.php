<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Trip extends Model
{
    use HasFactory;

    protected $fillable = [
        'driver_id',
        'from',
        'to',
        'date',
        'latter_url',
        'is_deleted',
        'created_at',
        'updated_at',
    ];

    public function passengers()
    {
        return $this->hasMany(Passenger::class);
    }

}
