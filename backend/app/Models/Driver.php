<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Contracts\Auth\Authenticatable as AuthenticatableContract;
use Illuminate\Auth\Authenticatable;
use Tymon\JWTAuth\Contracts\JWTSubject;

class Driver extends Model implements JWTSubject, AuthenticatableContract
{
    use SoftDeletes, Authenticatable;

    protected $fillable = [
        'name',
        'company_id',
        'akama_number',
        'phone_number',
        'car_number',
        'car_model',
        'password',
        'password_text',
        'can_generate_kashf',
        'can_generate_aqd',
        'status'
    ];

    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims()
    {
        return [];
    }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function passengers()
    {
        return $this->hasMany(Passenger::class);
    }
}
