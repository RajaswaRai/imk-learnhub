<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AcademicYear;
use App\Models\User;
use App\StudentCsvImporter;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules;
use RuntimeException;
use Symfony\Component\HttpFoundation\StreamedResponse;

class StudentController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'academic_year_id' => ['required', 'exists:academic_years,id'],
            'name' => ['required', 'string', 'max:255'],
            'nrp' => ['nullable', 'string', 'max:32', 'unique:users,nrp'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        User::query()->create([
            'name' => $validated['name'],
            'nrp' => $validated['nrp'] ?? null,
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'academic_year_id' => $validated['academic_year_id'],
            'email_verified_at' => now(),
        ]);

        return redirect()
            ->back()
            ->with('status', 'Akun mahasiswa '.$validated['name'].' berhasil dibuat.');
    }

    public function import(Request $request, StudentCsvImporter $importer): RedirectResponse
    {
        $validated = $request->validate([
            'academic_year_id' => ['required', 'exists:academic_years,id'],
            'file' => ['required', 'file', 'mimes:csv,txt', 'max:2048'],
        ]);

        $academicYear = AcademicYear::query()->findOrFail($validated['academic_year_id']);

        try {
            $summary = $importer->import(
                $request->file('file')->getRealPath(),
                $academicYear,
            );
        } catch (RuntimeException $exception) {
            return redirect()
                ->route('admin.academic-years.index', ['academic_year' => $academicYear->id])
                ->withErrors(['file' => $exception->getMessage()]);
        }

        return redirect()
            ->route('admin.academic-years.index', ['academic_year' => $academicYear->id])
            ->with('import_summary', $summary)
            ->with('status', $summary['imported'].' akun mahasiswa berhasil diimpor.');
    }

    public function template(Request $request): StreamedResponse
    {
        $academicYear = AcademicYear::query()->find($request->integer('academic_year'));

        $filename = 'template-import-mahasiswa'.($academicYear ? '-'.$academicYear->slug : '').'.csv';

        return response()->streamDownload(function (): void {
            $handle = fopen('php://output', 'w');

            fputcsv($handle, ['name', 'nrp', 'email', 'password']);
            fputcsv($handle, ['Budi Santoso', '2211100001', 'budi@example.com', 'rahasia123']);
            fputcsv($handle, ['Siti Aminah', '2211100002', 'siti@example.com', 'rahasia123']);

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    public function update(Request $request, User $student): RedirectResponse
    {
        abort_unless($student->isAdmin() === false, 404);

        $validated = $request->validate([
            'academic_year_id' => ['required', 'exists:academic_years,id'],
            'name' => ['required', 'string', 'max:255'],
            'nrp' => ['nullable', 'string', 'max:32', Rule::unique('users', 'nrp')->ignore($student->id)],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', Rule::unique('users', 'email')->ignore($student->id)],
        ]);

        $student->update($validated);

        return redirect()
            ->back()
            ->with('status', 'Data mahasiswa berhasil diperbarui.');
    }

    public function destroy(User $student): RedirectResponse
    {
        abort_unless($student->isAdmin() === false, 404);

        $student->delete();

        return redirect()
            ->back()
            ->with('status', 'Akun mahasiswa berhasil dihapus.');
    }
}
