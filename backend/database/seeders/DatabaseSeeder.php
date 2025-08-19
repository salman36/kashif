<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Database\Seeders\CompanySeeder;
use Database\Seeders\UserSeeder;
use Database\Seeders\PermissionSeeder;
use Database\Seeders\PassengerSeeder;
use Database\Seeders\PdfLetterSeeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            CompanySeeder::class,
            UserSeeder::class,
            PermissionSeeder::class,
            PassengerSeeder::class,
            PdfLetterSeeder::class,  // Ensure this is listed here
        ]);
    }
}
