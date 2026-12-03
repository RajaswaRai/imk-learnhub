<?php

namespace App;

use Illuminate\Process\Exceptions\ProcessTimedOutException;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Str;
use RuntimeException;

class PythonSandbox
{
    /**
     * Execute the given Python source and capture its result.
     *
     * @return array{stdout: string, stderr: string, exit_code: int, timed_out: bool, duration_ms: int}
     */
    public function run(string $code): array
    {
        $code = $this->stripNetworkAccess($code);

        $directory = storage_path('app/sandbox');
        File::ensureDirectoryExists($directory);

        $scriptPath = $directory.DIRECTORY_SEPARATOR.'run-'.Str::uuid().'.py';
        File::put($scriptPath, $code);

        $startedAt = microtime(true);

        try {
            $result = Process::timeout((int) config('sandbox.timeout_seconds', 5))
                ->run([$this->binary(), $scriptPath]);
            $timedOut = false;
            $stdout = $result->output();
            $stderr = $result->errorOutput();
            $exitCode = $result->exitCode();
        } catch (ProcessTimedOutException $exception) {
            $timedOut = true;
            $stdout = $exception->result->output();
            $stderr = 'Waktu eksekusi habis (timeout '.config('sandbox.timeout_seconds').' detik).';
            $exitCode = 124;
        } finally {
            File::delete($scriptPath);
        }

        $durationMs = (int) round((microtime(true) - $startedAt) * 1000);

        return [
            'stdout' => $this->truncate($stdout),
            'stderr' => $this->truncate($stderr),
            'exit_code' => $exitCode,
            'timed_out' => $timedOut,
            'duration_ms' => $durationMs,
        ];
    }

    private function binary(): string
    {
        $binary = (string) config('sandbox.python_binary', 'python');

        if ($binary === '') {
            throw new RuntimeException('Biner Python belum dikonfigurasi.');
        }

        return $binary;
    }

    private function stripNetworkAccess(string $code): string
    {
        if (config('sandbox.allow_network', false)) {
            return $code;
        }

        $blocked = ['import socket', 'import urllib', 'import requests', 'from urllib', 'from socket'];

        return implode("\n", array_map(
            static function (string $line) use ($blocked): string {
                $trimmed = ltrim($line);

                foreach ($blocked as $prefix) {
                    if (str_starts_with($trimmed, $prefix)) {
                        return '# diblokir oleh sandbox: '.$trimmed;
                    }
                }

                return $line;
            },
            explode("\n", $code),
        ));
    }

    private function truncate(string $output): string
    {
        $limit = (int) config('sandbox.max_output_bytes', 20000);

        if (strlen($output) <= $limit) {
            return $output;
        }

        return substr($output, 0, $limit)."\n… output dipotong …";
    }
}
