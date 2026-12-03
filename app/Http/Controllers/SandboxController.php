<?php

namespace App\Http\Controllers;

use App\LearningProgress;
use App\PythonSandbox;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SandboxController extends Controller
{
    public function index(Request $request): Response
    {
        $progress = new LearningProgress($request->user());

        return Inertia::render('Sandbox', [
            'semester' => 'Semester Ganjil 2026/2027',
            'currentStage' => collect($progress->stageStatuses())
                ->search('active') ?: 1,
            'starterCode' => $this->starterCode(),
            'timeoutSeconds' => (int) config('sandbox.timeout_seconds', 5),
        ]);
    }

    public function run(Request $request, PythonSandbox $sandbox): JsonResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:20000'],
        ]);

        $result = $sandbox->run($validated['code']);

        return response()->json($result);
    }

    private function starterCode(): string
    {
        return <<<'PYTHON'
        # Sandbox Coding LearnHub
        # Tulis kode Python-mu di sini, lalu tekan "Jalankan".

        nama = "Mahasiswa LearnHub"
        print(f"Halo, {nama}!")

        for i in range(1, 4):
            print("Baris", i)
        PYTHON;
    }
}
