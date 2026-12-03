<?php

use App\Http\Controllers\Admin\AcademicYearController;
use App\Http\Controllers\Admin\ProjectAssignmentController;
use App\Http\Controllers\Admin\StudentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LearningPathController;
use App\Http\Controllers\LessonController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProgressController;
use App\Http\Controllers\ProjectSubmissionController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\SandboxController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', DashboardController::class)
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/learning-path', LearningPathController::class)->name('learning-path.show');
    Route::get('/progress', ProgressController::class)->name('progress.index');
    Route::get('/sandbox', [SandboxController::class, 'index'])->name('sandbox.index');
    Route::post('/sandbox/run', [SandboxController::class, 'run'])
        ->middleware('throttle:30,1')
        ->name('sandbox.run');
    Route::get('/lessons/{lesson}', LessonController::class)
        ->where('lesson', '[1-8]\.[12]')
        ->name('lessons.show');
    Route::post('/lessons/{lesson}/complete', [LessonController::class, 'complete'])
        ->where('lesson', '[1-8]\.[12]')
        ->name('lessons.complete');
    Route::get('/projects/stage/{stage}', [ProjectSubmissionController::class, 'show'])
        ->whereNumber('stage')
        ->name('projects.show');
    Route::post('/projects/stage/{stage}', [ProjectSubmissionController::class, 'store'])
        ->whereNumber('stage')
        ->name('projects.store');
    Route::get('/projects/assignments/{assignment}/download', [ProjectSubmissionController::class, 'download'])
        ->name('projects.download');
    Route::get('/quizzes/stage/{stage}/ready', [QuizController::class, 'ready'])
        ->whereNumber('stage')
        ->name('quizzes.ready');
    Route::get('/quizzes/stage/{stage}', [QuizController::class, 'show'])
        ->whereNumber('stage')
        ->name('quizzes.show');
    Route::post('/quizzes/stage/{stage}', [QuizController::class, 'submit'])
        ->whereNumber('stage')
        ->name('quizzes.submit');
    Route::get('/quizzes/stage/{stage}/review', [QuizController::class, 'review'])
        ->whereNumber('stage')
        ->name('quizzes.review');
});

Route::middleware(['auth', 'verified', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/academic-years', [AcademicYearController::class, 'index'])->name('academic-years.index');
        Route::post('/academic-years', [AcademicYearController::class, 'store'])->name('academic-years.store');
        Route::patch('/academic-years/{academicYear}', [AcademicYearController::class, 'update'])->name('academic-years.update');
        Route::post('/academic-years/{academicYear}/activate', [AcademicYearController::class, 'activate'])->name('academic-years.activate');
        Route::delete('/academic-years/{academicYear}', [AcademicYearController::class, 'destroy'])->name('academic-years.destroy');

        Route::post('/students', [StudentController::class, 'store'])->name('students.store');
        Route::post('/students/import', [StudentController::class, 'import'])->name('students.import');
        Route::get('/students/template', [StudentController::class, 'template'])->name('students.template');
        Route::patch('/students/{student}', [StudentController::class, 'update'])->name('students.update');
        Route::delete('/students/{student}', [StudentController::class, 'destroy'])->name('students.destroy');

        Route::get('/project-assignments', [ProjectAssignmentController::class, 'index'])->name('project-assignments.index');
        Route::post('/project-assignments', [ProjectAssignmentController::class, 'store'])->name('project-assignments.store');
        Route::patch('/project-assignments/{projectAssignment}', [ProjectAssignmentController::class, 'update'])->name('project-assignments.update');
        Route::delete('/project-assignments/{projectAssignment}', [ProjectAssignmentController::class, 'destroy'])->name('project-assignments.destroy');
        Route::get('/project-submissions/{submission}/download', [ProjectAssignmentController::class, 'downloadSubmission'])->name('project-submissions.download');
    });

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
