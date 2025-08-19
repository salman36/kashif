<?php
namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Super Admin
        User::create([
            'company_id' => 1,
            'name' => 'Super Admin',
            'car_number' => '0000',
            'password' => Hash::make('password'),
            'role' => 'super_admin',
            'is_active' => true,
        ]);

        // Agency Admin
        User::create([
            'company_id' => 1,
            'name' => 'Agency Admin',
            'car_number' => '1111',
            'password' => Hash::make('password'),
            'role' => 'agency_admin',
            'is_active' => true,
        ]);

        // Driver/User
        User::create([
            'company_id' => 1,
            'name' => 'Syed Zuhaib',
            'akama_number' => '1234567890',
            'phone' => '0500000000',
            'car_number' => '4181',
            'password' => Hash::make('password'),
            'role' => 'driver',
            'is_active' => true,
        ]);
    }
}

