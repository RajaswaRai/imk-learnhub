import AdminLayout from "@/Components/LearnHub/AdminLayout";
import ConfirmModal from "@/Components/LearnHub/ConfirmModal";
import InputError from "@/Components/InputError";
import TextInput from "@/Components/TextInput";
import admin from "@/routes/admin";
import { router, useForm } from "@inertiajs/react";
import { useState } from "react";

/**
 * @param {{
 *   auth: { user: { name: string, email: string } },
 *   academicYears: Array<{ id: number, name: string, slug: string, isActive: boolean, studentsCount: number }>,
 *   selectedYearId: number | null,
 *   students: Array<{ id: number, name: string, nrp: string | null, email: string, createdAt: string | null }>,
 *   flash?: { status?: string | null, importSummary?: { imported: number, skipped: number, errors: string[] } | null },
 * }} props
 */
export default function AcademicYears({
    auth,
    academicYears,
    selectedYearId,
    students,
    flash,
}) {
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [showStudentForm, setShowStudentForm] = useState(false);
    const [studentToDelete, setStudentToDelete] = useState(null);
    const [yearToDelete, setYearToDelete] = useState(null);

    const selectedYear = academicYears.find((y) => y.id === selectedYearId);

    const yearForm = useForm({ name: "" });

    const studentForm = useForm({
        academic_year_id: selectedYearId ?? "",
        name: "",
        nrp: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const importForm = useForm({
        academic_year_id: selectedYearId ?? "",
        file: null,
    });

    const fieldClass =
        "w-full rounded-lg border-0 bg-[var(--color-surface-soft)] px-4 py-2.5 text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)]";
    const labelClass =
        "mb-1.5 block text-[11px] font-semibold text-[var(--color-muted)]";

    function submitYear(event) {
        event.preventDefault();
        yearForm.post(admin.academicYears.store.url(), {
            preserveScroll: true,
            onSuccess: () => {
                yearForm.reset();
                setShowCreateForm(false);
            },
        });
    }

    function submitStudent(event) {
        event.preventDefault();
        studentForm.post(admin.students.store.url(), {
            preserveScroll: true,
            onSuccess: () => {
                studentForm.reset();
                studentForm.setData(
                    "academic_year_id",
                    selectedYearId ?? "",
                );
                setShowStudentForm(false);
            },
        });
    }

    function submitImport(event) {
        event.preventDefault();
        importForm.post(admin.students.import.url(), {
            preserveScroll: true,
            onSuccess: () => importForm.reset("file"),
        });
    }

    function selectYear(id) {
        router.get(
            admin.academicYears.index.url({ query: { academic_year: id } }),
            {},
            { preserveState: true, preserveScroll: true },
        );
    }

    function confirmDeleteStudent() {
        if (!studentToDelete) return;
        router.delete(admin.students.destroy.url(studentToDelete.id), {
            preserveScroll: true,
            onFinish: () => setStudentToDelete(null),
        });
    }

    function confirmDeleteYear() {
        if (!yearToDelete) return;
        router.delete(admin.academicYears.destroy.url(yearToDelete.id), {
            preserveScroll: true,
            onFinish: () => setYearToDelete(null),
        });
    }

    return (
        <AdminLayout auth={auth} title="Tahun Ajaran" activeRoute="academicYears">
            <header className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-[var(--color-ink)] sm:text-[22px]">
                        Manajemen Tahun Ajaran
                    </h1>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                        Buat tahun ajaran, lalu assign akun mahasiswa ke dalamnya.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setShowCreateForm((value) => !value)}
                    className="inline-flex min-h-10 items-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)]"
                >
                    + Tahun Ajaran
                </button>
            </header>

            {flash?.status && (
                <p
                    role="status"
                    className="rounded-xl border border-[var(--color-mint)] bg-[var(--color-mint)]/40 px-4 py-3 text-xs font-semibold text-[var(--color-forest-muted)]"
                >
                    {flash.status}
                </p>
            )}

            {flash?.importSummary && (
                <div className="rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-xs text-[var(--color-ink)]">
                    <p className="font-semibold">
                        Impor selesai: {flash.importSummary.imported} berhasil,{" "}
                        {flash.importSummary.skipped} dilewati.
                    </p>
                    {flash.importSummary.errors?.length > 0 && (
                        <ul className="mt-2 list-disc pl-4 text-[11px] text-[var(--color-muted)]">
                            {flash.importSummary.errors.map((error, index) => (
                                <li key={index}>{error}</li>
                            ))}
                        </ul>
                    )}
                </div>
            )}

            {showCreateForm && (
                <form
                    onSubmit={submitYear}
                    className="rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-sm"
                >
                    <div className="flex flex-wrap items-end gap-3">
                        <div className="min-w-52 flex-1">
                            <label htmlFor="year-name" className={labelClass}>
                                Nama Tahun Ajaran
                            </label>
                            <TextInput
                                id="year-name"
                                value={yearForm.data.name}
                                onChange={(e) =>
                                    yearForm.setData("name", e.target.value)
                                }
                                placeholder="2026/2027"
                                className={fieldClass}
                                required
                            />
                            <InputError
                                message={yearForm.errors.name}
                                className="mt-1"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={yearForm.processing}
                            className="inline-flex min-h-10 items-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)] disabled:opacity-50"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            )}

            <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
                <section aria-labelledby="years-heading" className="flex flex-col gap-2">
                    <h2
                        id="years-heading"
                        className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-muted)]"
                    >
                        Daftar Tahun Ajaran
                    </h2>
                    {academicYears.length === 0 ? (
                        <p className="rounded-2xl border border-dashed border-[var(--color-border)] bg-white p-6 text-center text-xs text-[var(--color-muted)]">
                            Belum ada tahun ajaran.
                        </p>
                    ) : (
                        academicYears.map((year) => {
                            const isSelected = year.id === selectedYearId;

                            return (
                                <div
                                    key={year.id}
                                    className={`rounded-xl border bg-white p-3 shadow-sm transition-colors ${
                                        isSelected
                                            ? "border-[var(--color-forest)]"
                                            : "border-[var(--color-border)]"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => selectYear(year.id)}
                                        className="flex w-full items-center justify-between gap-2 text-left"
                                    >
                                        <span>
                                            <span className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-[var(--color-ink)]">
                                                    {year.name}
                                                </span>
                                                {year.isActive && (
                                                    <span className="rounded-full bg-[var(--color-mint)] px-2 py-0.5 text-[9px] font-bold text-[var(--color-forest)]">
                                                        Aktif
                                                    </span>
                                                )}
                                            </span>
                                            <span className="mt-0.5 block text-[11px] text-[var(--color-muted)]">
                                                {year.studentsCount} mahasiswa
                                            </span>
                                        </span>
                                    </button>
                                    <div className="mt-2 flex items-center gap-2">
                                        {!year.isActive && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.post(
                                                        admin.academicYears.activate.url(
                                                            year.id,
                                                        ),
                                                        {},
                                                        { preserveScroll: true },
                                                    )
                                                }
                                                className="rounded-lg border border-[var(--color-border)] px-2 py-1 text-[10px] font-semibold text-[var(--color-forest-muted)] hover:bg-[var(--color-surface-soft)]"
                                            >
                                                Set Aktif
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setYearToDelete(year)}
                                            className="rounded-lg border border-red-200 px-2 py-1 text-[10px] font-semibold text-red-600 hover:bg-red-50"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </section>

                <section aria-labelledby="students-heading" className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2
                            id="students-heading"
                            className="text-sm font-bold text-[var(--color-ink)]"
                        >
                            Mahasiswa{" "}
                            {selectedYear ? `· ${selectedYear.name}` : ""}
                        </h2>
                        {selectedYear && (
                            <button
                                type="button"
                                onClick={() =>
                                    setShowStudentForm((value) => !value)
                                }
                                className="inline-flex min-h-9 items-center rounded-xl border border-[var(--color-border)] bg-white px-3 text-[11px] font-semibold text-[var(--color-forest-muted)] hover:bg-[var(--color-surface-soft)]"
                            >
                                + Akun Mahasiswa
                            </button>
                        )}
                    </div>

                    {selectedYear && showStudentForm && (
                        <form
                            onSubmit={submitStudent}
                            className="grid gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-sm sm:grid-cols-2"
                        >
                            <div>
                                <label className={labelClass}>Nama</label>
                                <TextInput
                                    value={studentForm.data.name}
                                    onChange={(e) =>
                                        studentForm.setData(
                                            "name",
                                            e.target.value,
                                        )
                                    }
                                    className={fieldClass}
                                    required
                                />
                                <InputError
                                    message={studentForm.errors.name}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <label className={labelClass}>NRP</label>
                                <TextInput
                                    value={studentForm.data.nrp}
                                    onChange={(e) =>
                                        studentForm.setData(
                                            "nrp",
                                            e.target.value,
                                        )
                                    }
                                    className={fieldClass}
                                />
                                <InputError
                                    message={studentForm.errors.nrp}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Email</label>
                                <TextInput
                                    type="email"
                                    value={studentForm.data.email}
                                    onChange={(e) =>
                                        studentForm.setData(
                                            "email",
                                            e.target.value,
                                        )
                                    }
                                    className={fieldClass}
                                    required
                                />
                                <InputError
                                    message={studentForm.errors.email}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Password</label>
                                <TextInput
                                    type="password"
                                    value={studentForm.data.password}
                                    onChange={(e) =>
                                        studentForm.setData(
                                            "password",
                                            e.target.value,
                                        )
                                    }
                                    className={fieldClass}
                                    required
                                />
                                <InputError
                                    message={studentForm.errors.password}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <label className={labelClass}>
                                    Konfirmasi Password
                                </label>
                                <TextInput
                                    type="password"
                                    value={
                                        studentForm.data.password_confirmation
                                    }
                                    onChange={(e) =>
                                        studentForm.setData(
                                            "password_confirmation",
                                            e.target.value,
                                        )
                                    }
                                    className={fieldClass}
                                    required
                                />
                            </div>
                            <div className="flex items-end">
                                <button
                                    type="submit"
                                    disabled={studentForm.processing}
                                    className="inline-flex min-h-10 items-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)] disabled:opacity-50"
                                >
                                    Buat Akun
                                </button>
                            </div>
                        </form>
                    )}

                    {selectedYear && (
                        <form
                            onSubmit={submitImport}
                            encType="multipart/form-data"
                            className="flex flex-wrap items-end gap-3 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-4"
                        >
                            <div className="min-w-52 flex-1">
                                <label className={labelClass}>
                                    Impor massal dari CSV
                                </label>
                                <input
                                    type="file"
                                    accept=".csv,text/csv"
                                    onChange={(e) =>
                                        importForm.setData(
                                            "file",
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                    className="block w-full text-xs text-[var(--color-muted)] file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--color-mint)] file:px-3 file:py-2 file:text-[11px] file:font-semibold file:text-[var(--color-forest)]"
                                />
                                <InputError
                                    message={importForm.errors.file}
                                    className="mt-1"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={importForm.processing}
                                className="inline-flex min-h-10 items-center rounded-xl border border-[var(--color-border)] bg-white px-4 text-xs font-bold text-[var(--color-forest-muted)] transition-colors hover:bg-[var(--color-surface-soft)] disabled:opacity-50"
                            >
                                Impor
                            </button>
                            <a
                                href={admin.students.template.url({
                                    query: { academic_year: selectedYear.id },
                                })}
                                className="inline-flex min-h-10 items-center rounded-xl text-xs font-semibold text-[var(--color-forest)] underline underline-offset-2"
                            >
                                Unduh template (.csv)
                            </a>
                        </form>
                    )}

                    <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm">
                        <table className="min-w-full divide-y divide-[var(--color-border)] text-sm">
                            <thead className="bg-[var(--color-surface-soft)]">
                                <tr className="text-left text-[10px] uppercase tracking-wide text-[var(--color-muted)]">
                                    <th className="px-4 py-3 font-bold">Nama</th>
                                    <th className="px-4 py-3 font-bold">NRP</th>
                                    <th className="px-4 py-3 font-bold">Email</th>
                                    <th className="px-4 py-3 font-bold text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)]">
                                {students.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-4 py-8 text-center text-xs text-[var(--color-muted)]"
                                        >
                                            Belum ada mahasiswa pada tahun
                                            ajaran ini.
                                        </td>
                                    </tr>
                                ) : (
                                    students.map((student) => (
                                        <tr key={student.id}>
                                            <td className="px-4 py-3 font-semibold text-[var(--color-ink)]">
                                                {student.name}
                                            </td>
                                            <td className="px-4 py-3 text-[var(--color-muted)]">
                                                {student.nrp ?? "-"}
                                            </td>
                                            <td className="px-4 py-3 text-[var(--color-muted)]">
                                                {student.email}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setStudentToDelete(
                                                            student,
                                                        )
                                                    }
                                                    className="rounded-lg border border-red-200 px-2 py-1 text-[10px] font-semibold text-red-600 hover:bg-red-50"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>

            <ConfirmModal
                show={studentToDelete !== null}
                title="Hapus akun mahasiswa?"
                description={`Akun ${studentToDelete?.name ?? ""} beserta progres belajarnya akan dihapus permanen.`}
                confirmLabel="Hapus"
                onConfirm={confirmDeleteStudent}
                onCancel={() => setStudentToDelete(null)}
            />

            <ConfirmModal
                show={yearToDelete !== null}
                title="Hapus tahun ajaran?"
                description={`Tahun ajaran ${yearToDelete?.name ?? ""} akan dihapus. Mahasiswa di dalamnya akan kehilangan keterkaitan tahun ajaran.`}
                confirmLabel="Hapus"
                onConfirm={confirmDeleteYear}
                onCancel={() => setYearToDelete(null)}
            />
        </AdminLayout>
    );
}
