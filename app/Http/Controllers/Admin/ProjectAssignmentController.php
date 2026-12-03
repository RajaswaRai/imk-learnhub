<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProjectAssignment;
use App\Models\ProjectSubmission;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ProjectAssignmentController extends Controller
{
    public function index(): Response
    {
        $assignments = ProjectAssignment::query()
            ->withCount('submissions')
            ->orderBy('stage')
            ->get()
            ->map(static fn (ProjectAssignment $assignment): array => [
                'id' => $assignment->id,
                'stage' => $assignment->stage,
                'title' => $assignment->title,
                'description' => $assignment->description,
                'dueAt' => $assignment->due_at?->toIso8601String(),
                'isPublished' => $assignment->is_published,
                'submissionsCount' => $assignment->submissions_count,
            ]);

        return Inertia::render('Admin/ProjectAssignments', [
            'assignments' => $assignments,
            'submissions' => ProjectAssignment::query()
                ->with(['submissions.user'])
                ->orderBy('stage')
                ->get()
                ->flatMap(static fn (ProjectAssignment $assignment) => $assignment->submissions->map(
                    static fn ($submission): array => [
                        'id' => $submission->id,
                        'stage' => $assignment->stage,
                        'assignmentTitle' => $assignment->title,
                        'studentName' => $submission->user?->name,
                        'studentNrp' => $submission->user?->nrp,
                        'originalName' => $submission->original_name,
                        'fileSize' => $submission->file_size,
                        'notes' => $submission->notes,
                        'submittedAt' => $submission->submitted_at->toIso8601String(),
                        'downloadUrl' => route('admin.project-submissions.download', $submission, false),
                    ],
                )),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateAssignment($request);

        ProjectAssignment::query()->updateOrCreate(
            ['stage' => $validated['stage']],
            $validated,
        );

        return redirect()
            ->back()
            ->with('status', 'Tugas proyek Stage '.$validated['stage'].' berhasil disimpan.');
    }

    public function update(Request $request, ProjectAssignment $projectAssignment): RedirectResponse
    {
        $validated = $this->validateAssignment($request, $projectAssignment);

        $projectAssignment->update($validated);

        return redirect()
            ->back()
            ->with('status', 'Tugas proyek berhasil diperbarui.');
    }

    public function destroy(ProjectAssignment $projectAssignment): RedirectResponse
    {
        $projectAssignment->delete();

        return redirect()
            ->back()
            ->with('status', 'Tugas proyek berhasil dihapus.');
    }

    public function downloadSubmission(ProjectSubmission $submission): StreamedResponse
    {
        abort_unless(Storage::disk('local')->exists($submission->file_path), 404);

        return Storage::disk('local')->download($submission->file_path, $submission->original_name);
    }

    /**
     * @return array{stage: int, title: string, description: string|null, due_at: string|null, is_published: bool}
     */
    private function validateAssignment(Request $request, ?ProjectAssignment $assignment = null): array
    {
        $validated = $request->validate([
            'stage' => [
                'required',
                'integer',
                'between:1,8',
                Rule::unique('project_assignments', 'stage')->ignore($assignment?->id),
            ],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:5000'],
            'due_at' => ['nullable', 'date'],
            'is_published' => ['boolean'],
        ]);

        $validated['is_published'] = $request->boolean('is_published');

        return $validated;
    }
}
