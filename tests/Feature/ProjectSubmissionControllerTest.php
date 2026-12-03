<?php

namespace Tests\Feature;

use App\Models\ProjectAssignment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProjectSubmissionControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_project_page_requires_submission_before_quiz(): void
    {
        $user = User::factory()->create();
        ProjectAssignment::factory()->create(['stage' => 1, 'is_published' => true]);

        $this->actingAs($user)
            ->get(route('projects.show', ['stage' => 1]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('ProjectSubmission')
                ->where('stage', 1)
                ->where('assignment.stage', 1)
                ->where('submission', null));
    }

    public function test_quiz_is_gated_when_project_has_no_submission(): void
    {
        $user = User::factory()->create();
        ProjectAssignment::factory()->create(['stage' => 1, 'is_published' => true]);

        $this->actingAs($user)
            ->get(route('quizzes.show', ['stage' => 1]))
            ->assertInertia(fn (Assert $page) => $page
                ->where('projectRequirement.required', true)
                ->where('projectRequirement.submitted', false));

        $this->actingAs($user)
            ->post(route('quizzes.submit', ['stage' => 1]), ['answers' => []])
            ->assertRedirect(route('projects.show', ['stage' => 1]));
    }

    public function test_student_can_upload_a_project_submission(): void
    {
        Storage::fake('local');

        $user = User::factory()->create();
        ProjectAssignment::factory()->create(['stage' => 1, 'is_published' => true]);

        $this->actingAs($user)
            ->post(route('projects.store', ['stage' => 1]), [
                'file' => UploadedFile::fake()->create('proyek.zip', 256, 'application/zip'),
                'notes' => 'Ini proyek saya.',
            ])
            ->assertRedirect(route('projects.show', ['stage' => 1]));

        $this->assertDatabaseHas('project_submissions', [
            'user_id' => $user->id,
            'original_name' => 'proyek.zip',
        ]);
    }

    public function test_submission_unlocks_the_quiz(): void
    {
        Storage::fake('local');

        $user = User::factory()->create();
        ProjectAssignment::factory()->create(['stage' => 1, 'is_published' => true]);

        $this->actingAs($user)
            ->post(route('projects.store', ['stage' => 1]), [
                'file' => UploadedFile::fake()->create('proyek.zip', 128, 'application/zip'),
            ]);

        $this->actingAs($user)
            ->get(route('quizzes.show', ['stage' => 1]))
            ->assertInertia(fn (Assert $page) => $page
                ->where('projectRequirement.submitted', true));
    }

    public function test_upload_requires_a_valid_file(): void
    {
        Storage::fake('local');

        $user = User::factory()->create();
        ProjectAssignment::factory()->create(['stage' => 1, 'is_published' => true]);

        $this->actingAs($user)
            ->post(route('projects.store', ['stage' => 1]), [
                'file' => UploadedFile::fake()->create('virus.exe', 10, 'application/octet-stream'),
            ])
            ->assertSessionHasErrors('file');
    }
}
