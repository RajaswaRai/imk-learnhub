<?php

namespace App\Http\Controllers;

use App\LearningProgress;
use App\Models\ProjectAssignment;
use App\Models\ProjectSubmission;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProjectSubmissionController extends Controller
{
    public function show(Request $request, int $stage): Response
    {
        abort_unless($stage >= 1 && $stage <= 8, 404);

        $progress = new LearningProgress($request->user());
        abort_unless($progress->isStageUnlocked($stage), 403);

        $assignments = ProjectAssignment::query()
            ->where('stage', $stage)
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $submissions = ProjectSubmission::query()
            ->where('user_id', $request->user()->id)
            ->whereIn('project_assignment_id', $assignments->pluck('id'))
            ->get()
            ->keyBy('project_assignment_id');

        $items = $assignments->values()->map(function (ProjectAssignment $assignment, int $index) use ($submissions): array {
            $submission = $submissions->get($assignment->id);

            return [
                'id' => $assignment->id,
                'stage' => $assignment->stage,
                'order' => $index + 1,
                'title' => $assignment->title,
                'description' => $assignment->description,
                'dueAt' => $assignment->due_at?->toIso8601String(),
                'isOverdue' => $assignment->due_at?->isPast() ?? false,
                'submitted' => $submission !== null,
                'submission' => $submission === null ? null : [
                    'id' => $submission->id,
                    'originalName' => $submission->original_name,
                    'fileSize' => $submission->file_size,
                    'notes' => $submission->notes,
                    'submittedAt' => $submission->submitted_at->toIso8601String(),
                    'downloadUrl' => route('projects.download', ['assignment' => $assignment->id], false),
                ],
            ];
        });

        return Inertia::render('ProjectSubmission', [
            'semester' => 'Semester Ganjil 2026/2027',
            'stage' => $stage,
            'assignments' => $items,
            'pendingCount' => $items->where('submitted', false)->count(),
        ]);
    }

    public function store(Request $request, int $stage): RedirectResponse
    {
        abort_unless($stage >= 1 && $stage <= 8, 404);

        $progress = new LearningProgress($request->user());
        abort_unless($progress->isStageUnlocked($stage), 403);

        $validated = $request->validate([
            'project_assignment_id' => ['required', 'integer'],
            'file' => ['required', 'file', 'max:10240', 'mimes:zip,rar,7z,pdf,doc,docx,txt,py,ipynb'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $assignment = ProjectAssignment::query()
            ->where('id', $validated['project_assignment_id'])
            ->where('stage', $stage)
            ->where('is_published', true)
            ->first();

        abort_if($assignment === null, 404);

        $uploaded = $request->file('file');
        $path = $uploaded->store('project-submissions/stage-'.$stage, 'local');

        ProjectSubmission::query()->updateOrCreate(
            [
                'project_assignment_id' => $assignment->id,
                'user_id' => $request->user()->id,
            ],
            [
                'file_path' => $path,
                'original_name' => $uploaded->getClientOriginalName(),
                'file_size' => $uploaded->getSize(),
                'notes' => $validated['notes'] ?? null,
                'submitted_at' => now(),
            ],
        );

        return redirect()
            ->route('projects.show', ['stage' => $stage])
            ->with('status', 'Tugas proyek berhasil diunggah.');
    }

    public function download(Request $request, ProjectAssignment $assignment)
    {
        $submission = ProjectSubmission::query()
            ->where('user_id', $request->user()->id)
            ->where('project_assignment_id', $assignment->id)
            ->firstOrFail();

        abort_unless(Storage::disk('local')->exists($submission->file_path), 404);

        return Storage::disk('local')->download($submission->file_path, $submission->original_name);
    }
}
