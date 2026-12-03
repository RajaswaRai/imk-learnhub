<?php

namespace Tests\Feature\Admin;

use App\Models\AcademicYear;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class StudentImportTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_a_student_account(): void
    {
        $admin = User::factory()->admin()->create();
        $year = AcademicYear::factory()->create();

        $this->actingAs($admin)
            ->post(route('admin.students.store'), [
                'academic_year_id' => $year->id,
                'name' => 'Budi Santoso',
                'nrp' => '2211100001',
                'email' => 'budi@example.com',
                'password' => 'rahasia123',
                'password_confirmation' => 'rahasia123',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('users', [
            'email' => 'budi@example.com',
            'nrp' => '2211100001',
            'role' => 'student',
            'academic_year_id' => $year->id,
        ]);
    }

    public function test_admin_can_import_students_from_csv(): void
    {
        $admin = User::factory()->admin()->create();
        $year = AcademicYear::factory()->create();

        $csv = "name,nrp,email,password\n"
            ."Budi Santoso,2211100001,budi@example.com,rahasia123\n"
            ."Siti Aminah,2211100002,siti@example.com,rahasia123\n";

        $file = UploadedFile::fake()->createWithContent('students.csv', $csv);

        $this->actingAs($admin)
            ->post(route('admin.students.import'), [
                'academic_year_id' => $year->id,
                'file' => $file,
            ])
            ->assertRedirect(route('admin.academic-years.index', ['academic_year' => $year->id]))
            ->assertSessionHas('import_summary', fn (array $summary): bool => $summary['imported'] === 2);

        $this->assertDatabaseHas('users', [
            'email' => 'budi@example.com',
            'role' => 'student',
            'academic_year_id' => $year->id,
        ]);
        $this->assertDatabaseHas('users', [
            'email' => 'siti@example.com',
            'role' => 'student',
        ]);
    }

    public function test_import_skips_duplicate_emails(): void
    {
        $admin = User::factory()->admin()->create();
        $year = AcademicYear::factory()->create();
        User::factory()->create(['email' => 'budi@example.com']);

        $csv = "name,nrp,email\nBudi,2211100001,budi@example.com\nAni,2211100002,ani@example.com\n";
        $file = UploadedFile::fake()->createWithContent('students.csv', $csv);

        $this->actingAs($admin)
            ->post(route('admin.students.import'), [
                'academic_year_id' => $year->id,
                'file' => $file,
            ])
            ->assertSessionHas('import_summary', fn (array $summary): bool => $summary['imported'] === 1 && $summary['skipped'] === 1);
    }

    public function test_import_skips_duplicate_nrp_without_erroring(): void
    {
        $admin = User::factory()->admin()->create();
        $year = AcademicYear::factory()->create();
        User::factory()->create(['nrp' => '2211100001']);

        $csv = "name,nrp,email\nBudi,2211100001,budi@example.com\nAni,2211100002,ani@example.com\n";
        $file = UploadedFile::fake()->createWithContent('students.csv', $csv);

        $this->actingAs($admin)
            ->post(route('admin.students.import'), [
                'academic_year_id' => $year->id,
                'file' => $file,
            ])
            ->assertRedirect(route('admin.academic-years.index', ['academic_year' => $year->id]))
            ->assertSessionHas('import_summary', fn (array $summary): bool => $summary['imported'] === 1
                && $summary['skipped'] === 1
                && str_contains($summary['errors'][0], 'NRP'));

        $this->assertDatabaseMissing('users', ['email' => 'budi@example.com']);
        $this->assertDatabaseHas('users', ['email' => 'ani@example.com']);
    }

    public function test_import_skips_duplicate_rows_within_the_same_file(): void
    {
        $admin = User::factory()->admin()->create();
        $year = AcademicYear::factory()->create();

        $csv = "name,nrp,email\n"
            ."Budi,2211100001,budi@example.com\n"
            ."Budi Duplikat,2211100001,budi2@example.com\n"
            ."Budi Email Sama,2211100003,budi@example.com\n";

        $file = UploadedFile::fake()->createWithContent('students.csv', $csv);

        $this->actingAs($admin)
            ->post(route('admin.students.import'), [
                'academic_year_id' => $year->id,
                'file' => $file,
            ])
            ->assertSessionHas('import_summary', fn (array $summary): bool => $summary['imported'] === 1 && $summary['skipped'] === 2);
    }

    public function test_import_rejects_a_file_without_required_columns(): void
    {
        $admin = User::factory()->admin()->create();
        $year = AcademicYear::factory()->create();

        $file = UploadedFile::fake()->createWithContent('students.csv', "nama,telepon\nBudi,08123\n");

        $this->actingAs($admin)
            ->post(route('admin.students.import'), [
                'academic_year_id' => $year->id,
                'file' => $file,
            ])
            ->assertRedirect(route('admin.academic-years.index', ['academic_year' => $year->id]))
            ->assertSessionHasErrors('file');
    }

    public function test_template_download_returns_csv(): void
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->get(route('admin.students.template'));

        $response->assertOk();
        $response->assertHeader('content-type', 'text/csv; charset=UTF-8');
        $this->assertStringContainsString('name,nrp,email', $response->streamedContent());
    }

    public function test_admin_can_reassign_a_student_to_another_academic_year(): void
    {
        $admin = User::factory()->admin()->create();
        $first = AcademicYear::factory()->create(['name' => '2025/2026']);
        $second = AcademicYear::factory()->create(['name' => '2026/2027']);
        $student = User::factory()->create(['academic_year_id' => $first->id]);

        $this->actingAs($admin)
            ->patch(route('admin.students.update', $student), [
                'academic_year_id' => $second->id,
                'name' => $student->name,
                'nrp' => $student->nrp,
                'email' => $student->email,
            ])
            ->assertRedirect();

        $this->assertSame($second->id, $student->fresh()->academic_year_id);
    }

    public function test_admin_can_delete_a_student(): void
    {
        $admin = User::factory()->admin()->create();
        $student = User::factory()->create();

        $this->actingAs($admin)
            ->delete(route('admin.students.destroy', $student))
            ->assertRedirect();

        $this->assertDatabaseMissing('users', ['id' => $student->id]);
    }

    public function test_admin_cannot_delete_another_admin_via_student_route(): void
    {
        $admin = User::factory()->admin()->create();
        $otherAdmin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->delete(route('admin.students.destroy', $otherAdmin))
            ->assertNotFound();
    }
}
