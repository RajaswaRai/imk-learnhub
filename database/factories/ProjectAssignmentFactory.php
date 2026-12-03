<?php

namespace Database\Factories;

use App\Models\ProjectAssignment;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ProjectAssignment>
 */
class ProjectAssignmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'stage' => fake()->numberBetween(1, 8),
            'title' => 'Tugas Proyek '.fake()->sentence(3),
            'description' => fake()->paragraph(),
            'due_at' => now()->addWeek(),
            'is_published' => true,
        ];
    }
}
