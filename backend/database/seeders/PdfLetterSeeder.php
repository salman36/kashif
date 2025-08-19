<?php

namespace Database\Seeders;

use App\Models\PdfLetter;
use Illuminate\Database\Seeder;

class PdfLetterSeeder extends Seeder
{
    public function run(): void
    {
        PdfLetter::create([
            'user_id' => 3,
            'company_id' => 1,
            'pdf_type' => 'aqd',
            'passengers_json' => json_encode([
                [
                    'first_name' => 'Ali',
                    'passport' => 'P12345678',
                    'nationality' => 'Pakistani'
                ]
            ]),
            'pdf_file_path' => 'pdfs/FAWAZ_SYED_ZUHAIB_4181.pdf',
            'qr_code_path' => 'qrcodes/FAWAZ_SYED_ZUHAIB_4181.png',
            'shareable_link' => 'https://yourdomain.com/pdf/view/FAWAZ_SYED_ZUHAIB_4181',
        ]);
    }
}
