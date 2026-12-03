<?php

namespace Tests\Feature\Admin;

use App\Models\AcademicYear;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AcademicYearControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_login(): void
    {
        $this->get(route('admin.academic-years.index'))->assertRedirect(route('login'));
    }

    public function test_students_cannot_access_admin_pages(): void
    {
        $student = User::factory()->create();

        $this->actingAs($student)
            ->get(route('admin.academic-years.index'))
            ->assertForbidden();
    }

    public function test_admins_can_view_academic_years_with_students(): void
    {
        $admin = User::factory()->admin()->create();
        $year = AcademicYear::factory()->active()->create(['name' => '2026/2027']);
        User::factory()->create(['academic_year_id' => $year->id]);

        $this->actingAs($admin)
            ->get(route('admin.academic-years.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/AcademicYears')
                ->has('academicYears', 1)
                ->where('academicYears.0.name', '2026/2027')
                ->where('academicYears.0.studentsCount', 1)
                ->has('students', 1));
    }

    public function test_admin_can_create_an_academic_year(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->post(route('admin.academic-years.store'), ['name' => '2027/2028'])
            ->assertRedirect();

        $this->assertDatabaseHas('academic_years', [
            'name' => '2027/2028',
            'slug' => '20272028',
        ]);
    }

    public function test_creating_two_academic_years_with_the_same_name_is_rejected(): void
    {
        $admin = User::factory()->admin()->create();
        AcademicYear::factory()->create(['name' => '2026/2027']);

        $this->actingAs($admin)
            ->post(route('admin.academic-years.store'), ['name' => '2026/2027'])
            ->assertSessionHasErrors('name');
    }

    public function test_admin_can_activate_an_academic_year(): void
    {
        $admin = User::factory()->admin()->create();
        $current = AcademicYear::factory()->active()->create(['name' => '2025/2026']);
        $next = AcademicYear::factory()->create(['name' => '2026/2027']);

        $this->actingAs($admin)
            ->post(route('admin.academic-years.activate', $next))
            ->assertRedirect();

        $this->assertFalse($current->fresh()->is_active);
        $this->assertTrue($next->fresh()->is_active);
    }
}
