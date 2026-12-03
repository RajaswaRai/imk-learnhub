<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AcademicYear;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AcademicYearController extends Controller
{
    public function index(Request $request): Response
    {
        $academicYears = AcademicYear::query()
            ->withCount('users')
            ->orderByDesc('name')
            ->get()
            ->map(static fn (AcademicYear $year): array => [
                'id' => $year->id,
                'name' => $year->name,
                'slug' => $year->slug,
                'isActive' => $year->is_active,
                'studentsCount' => $year->users_count,
            ]);

        $selectedId = $request->integer('academic_year');

        if ($selectedId === 0 || ! $academicYears->contains('id', $selectedId)) {
            $selectedId = $academicYears->firstWhere('isActive', true)['id']
                ?? $academicYears->first()['id']
                ?? null;
        }

        $students = $selectedId === null
            ? collect()
            : AcademicYear::query()->find($selectedId)
                ?->users()
                ->orderBy('name')
                ->get()
                ->map(static fn (User $student): array => [
                    'id' => $student->id,
                    'name' => $student->name,
                    'nrp' => $student->nrp,
                    'email' => $student->email,
                    'createdAt' => $student->created_at?->toDateString(),
                ])
                ->values() ?? collect();

        return Inertia::render('Admin/AcademicYears', [
            'academicYears' => $academicYears,
            'selectedYearId' => $selectedId,
            'students' => $students,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:32', 'unique:academic_years,name'],
        ]);

        $academicYear = AcademicYear::query()->create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
        ]);

        return redirect()
            ->route('admin.academic-years.index', ['academic_year' => $academicYear->id])
            ->with('status', 'Tahun ajaran '.$academicYear->name.' berhasil dibuat.');
    }

    public function update(Request $request, AcademicYear $academicYear): RedirectResponse
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:32',
                Rule::unique('academic_years', 'name')->ignore($academicYear->id),
            ],
        ]);

        $academicYear->update([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
        ]);

        return redirect()
            ->route('admin.academic-years.index', ['academic_year' => $academicYear->id])
            ->with('status', 'Tahun ajaran berhasil diperbarui.');
    }

    public function activate(AcademicYear $academicYear): RedirectResponse
    {
        AcademicYear::query()->update(['is_active' => false]);
        $academicYear->update(['is_active' => true]);

        return redirect()
            ->route('admin.academic-years.index', ['academic_year' => $academicYear->id])
            ->with('status', 'Tahun ajaran '.$academicYear->name.' ditandai sebagai aktif.');
    }

    public function destroy(AcademicYear $academicYear): RedirectResponse
    {
        $academicYear->delete();

        return redirect()
            ->route('admin.academic-years.index')
            ->with('status', 'Tahun ajaran berhasil dihapus.');
    }
}
