<?php

namespace App;

use App\Models\AcademicYear;
use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Str;
use RuntimeException;

class StudentCsvImporter
{
    /**
     * Import students from an uploaded CSV file into the given academic year.
     *
     * Recognised columns: name, nrp, email, password (optional).
     *
     * @return array{imported: int, skipped: int, errors: array<int, string>}
     */
    public function import(string $path, AcademicYear $academicYear): array
    {
        $handle = fopen($path, 'r');

        if ($handle === false) {
            throw new RuntimeException('Berkas CSV tidak dapat dibaca.');
        }

        $header = fgetcsv($handle);
        $header = $header === false ? [] : $this->normalizeHeader($header);

        if (! in_array('name', $header, true) || ! in_array('email', $header, true)) {
            fclose($handle);

            throw new RuntimeException('Kolom wajib "name" dan "email" tidak ditemukan pada berkas CSV.');
        }

        $imported = 0;
        $skipped = 0;
        $errors = [];
        $rowNumber = 1;
        $seenEmails = [];
        $seenNrps = [];

        while (($row = fgetcsv($handle)) !== false) {
            $rowNumber++;

            if ($this->isEmptyRow($row)) {
                continue;
            }

            /** @var array<string, string> $data */
            $data = array_combine(
                array_slice($header, 0, count($row)),
                array_map('trim', array_slice($row, 0, count($header))),
            ) ?: [];

            $name = $data['name'] ?? '';
            $email = strtolower($data['email'] ?? '');
            $nrp = ($data['nrp'] ?? '') !== '' ? $data['nrp'] : null;

            if ($name === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $skipped++;
                $errors[] = "Baris {$rowNumber}: nama atau email tidak valid.";

                continue;
            }

            if (isset($seenEmails[$email]) || User::query()->where('email', $email)->exists()) {
                $skipped++;
                $errors[] = "Baris {$rowNumber}: email {$email} sudah terdaftar.";

                continue;
            }

            if ($nrp !== null && (isset($seenNrps[$nrp]) || User::query()->where('nrp', $nrp)->exists())) {
                $skipped++;
                $errors[] = "Baris {$rowNumber}: NRP {$nrp} sudah terdaftar.";

                continue;
            }

            $password = $data['password'] ?? '';

            if ($password === '') {
                $password = Str::password(10, symbols: false);
            }

            try {
                User::query()->create([
                    'name' => $name,
                    'nrp' => $nrp,
                    'email' => $email,
                    'password' => $password,
                    'role' => UserRole::Student,
                    'academic_year_id' => $academicYear->id,
                    'email_verified_at' => now(),
                ]);
            } catch (UniqueConstraintViolationException $exception) {
                $skipped++;
                $errors[] = $this->describeConstraintViolation($rowNumber, $exception);

                continue;
            }

            $seenEmails[$email] = true;

            if ($nrp !== null) {
                $seenNrps[$nrp] = true;
            }

            $imported++;
        }

        fclose($handle);

        return [
            'imported' => $imported,
            'skipped' => $skipped,
            'errors' => array_slice($errors, 0, 20),
        ];
    }

    private function describeConstraintViolation(int $rowNumber, UniqueConstraintViolationException $exception): string
    {
        $message = $exception->getMessage();

        if (str_contains($message, 'users_nrp_unique') || str_contains($message, '(nrp)')) {
            return "Baris {$rowNumber}: NRP sudah terdaftar.";
        }

        if (str_contains($message, 'users_email_unique') || str_contains($message, '(email)')) {
            return "Baris {$rowNumber}: email sudah terdaftar.";
        }

        return "Baris {$rowNumber}: data duplikat, baris dilewati.";
    }

    /**
     * @param  array<int, string|null>  $header
     * @return array<int, string>
     */
    private function normalizeHeader(array $header): array
    {
        return array_map(
            static fn (?string $column): string => Str::snake(trim((string) $column)),
            $header,
        );
    }

    /**
     * @param  array<int, string|null>  $row
     */
    private function isEmptyRow(array $row): bool
    {
        return collect($row)->filter(static fn (?string $value): bool => trim((string) $value) !== '')->isEmpty();
    }
}
