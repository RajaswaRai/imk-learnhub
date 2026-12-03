<?php

namespace Database\Seeders;

use App\Models\AcademicYear;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $academicYear = AcademicYear::query()->firstOrCreate(
            ['name' => '2026/2027'],
            ['is_active' => true],
        );

        User::factory()->admin()->create([
            'name' => 'Administrator LearnHub',
            'email' => 'admin@learnhub.com',
            'password' => 'admin123',
        ]);

        User::factory()->create([
            'name' => 'Mahasiswa Contoh',
            'nrp' => '2211100001',
            'email' => 'mahasiswa@learnhub.com',
            'password' => 'mahasiswa123',
            'academic_year_id' => $academicYear->id,
        ]);
    }
}
