<?php

namespace Tests\Feature\Admin;

use App\Models\ProjectAssignment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProjectAssignmentControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_students_cannot_access_project_assignment_management(): void
    {
        $student = User::factory()->create();

        $this->actingAs($student)
            ->get(route('admin.project-assignments.index'))
            ->assertForbidden();
    }

    public function test_admin_can_create_a_project_assignment(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->post(route('admin.project-assignments.store'), [
                'stage' => 1,
                'title' => 'Proyek Kalkulator Sederhana',
                'description' => 'Buat kalkulator dengan Python.',
                'due_at' => now()->addWeek()->toDateTimeString(),
                'is_published' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('project_assignments', [
            'stage' => 1,
            'title' => 'Proyek Kalkulator Sederhana',
            'is_published' => true,
        ]);
    }

    public function test_admin_can_view_assignments_and_submissions(): void
    {
        $admin = User::factory()->admin()->create();
        ProjectAssignment::factory()->create(['stage' => 2]);

        $this->actingAs($admin)
            ->get(route('admin.project-assignments.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/ProjectAssignments')
                ->has('assignments', 1)
                ->where('assignments.0.stage', 2)
                ->has('submissions'));
    }

    public function test_creating_duplicate_stage_is_rejected(): void
    {
        $admin = User::factory()->admin()->create();
        ProjectAssignment::factory()->create(['stage' => 3]);

        $this->actingAs($admin)
            ->post(route('admin.project-assignments.store'), [
                'stage' => 3,
                'title' => 'Duplikat',
                'is_published' => true,
            ])
            ->assertSessionHasErrors('stage');
    }
}
