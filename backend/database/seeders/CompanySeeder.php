<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Company;

class CompanySeeder extends Seeder
{
    public function run(): void
    {
        Company::create([
            'name' => 'FAWAZ',
            'letterhead_img' => 'letterheads/fawaz.png',
            'footer_img' => 'footers/fawaz_footer.png',
            'other_assets' => json_encode(['seal' => 'assets/seal.png']),
        ]);
    }
}
