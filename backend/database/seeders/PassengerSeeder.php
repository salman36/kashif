<?php
namespace Database\Seeders;

use App\Models\Passenger;
use Illuminate\Database\Seeder;

class PassengerSeeder extends Seeder
{
    public function run(): void
    {
        Passenger::create([
            'user_id' => 3,
            'document_type' => 'Passport',
            'document_number' => 'P12345678',
            'nationality' => 'Pakistani',
            'first_name' => 'Ali',
            'visa_form_image' => 'visa_forms/ali.jpg',
            'date' => now(),
        ]);
    }
}

