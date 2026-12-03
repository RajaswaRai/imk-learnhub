<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        User::factory()->create([
            'name' => 'Jasuke Ganteng',
            'email' => 'jasuke@learnhub.com',
            'password' => bcrypt('jasuke123'),
        ]);
    }
}
