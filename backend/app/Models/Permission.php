<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Permission extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'can_generate_kashf',
        'can_generate_aqd',
    ];

    protected $casts = [
        'can_generate_kashf' => 'boolean',
        'can_generate_aqd' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
