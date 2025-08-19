<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        Permission::create([
            'user_id' => 3, // Driver user
            'can_generate_aqd' => true,
            'can_generate_kashf' => true,
        ]);
    }
}
