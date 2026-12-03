<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SandboxControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_to_login(): void
    {
        $this->get(route('sandbox.index'))->assertRedirect(route('login'));
    }

    public function test_authenticated_user_receives_sandbox_page(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('sandbox.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Sandbox')
                ->where('currentStage', 1)
                ->has('starterCode')
                ->has('timeoutSeconds'));
    }

    public function test_run_requires_code(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->postJson(route('sandbox.run'), [])
            ->assertStatus(422)
            ->assertJsonValidationErrors('code');
    }

    public function test_run_executes_python_and_returns_output(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->postJson(route('sandbox.run'), ['code' => 'print("halo sandbox")']);

        $response->assertOk()
            ->assertJson([
                'timed_out' => false,
                'exit_code' => 0,
            ]);

        $this->assertStringContainsString('halo sandbox', $response->json('stdout'));
    }

    public function test_run_captures_python_errors(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)
            ->postJson(route('sandbox.run'), ['code' => 'raise ValueError("boom")']);

        $response->assertOk();
        $this->assertNotSame(0, $response->json('exit_code'));
        $this->assertStringContainsString('ValueError', $response->json('stderr'));
    }
}
