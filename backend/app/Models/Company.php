<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Company extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',  'letterhead_img', 'footer_img','status' ,'created_at' ,'updated_at','deleted_at'
    ];

    // public function drivers()
    // {
    //     return $this->hasMany(Driver::class);
    // }

    // public function letters()
    // {
    //     return $this->hasManyThrough(Letter::class, Driver::class);
    // }
}