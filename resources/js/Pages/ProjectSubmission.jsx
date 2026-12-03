import LearnHubPageLayout from "@/Components/LearnHub/LearnHubPageLayout";
import InputError from "@/Components/InputError";
import lessons from "@/routes/lessons";
import learningPath from "@/routes/learning-path";
import projects from "@/routes/projects";
import quizzes from "@/routes/quizzes";
import { Head, Link, useForm } from "@inertiajs/react";

function formatDateTime(value) {
    if (!value) return "Tanpa tenggat";
    try {
        return new Date(value).toLocaleString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    } catch {
        return value;
    }
}

function formatSize(bytes) {
    if (!bytes) return "-";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * @param {{
 *   auth: { user: { name: string, email: string } },
 *   semester: string,
 *   stage: number,
 *   assignment: { id: number, stage: number, title: string, description: string | null, dueAt: string | null, isOverdue: boolean } | null,
 *   submission: { id: number, originalName: string, fileSize: number, notes: string | null, submittedAt: string, downloadUrl: string } | null,
 *   flash?: { status?: string | null },
 * }} props
 */
export default function ProjectSubmission({
    auth,
    semester,
    stage,
    assignment,
    submission,
    flash,
}) {
    const form = useForm({ file: null, notes: "" });

    const fieldClass =
        "w-full rounded-lg border-0 bg-[var(--color-surface-soft)] px-4 py-3 text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)]";
    const labelClass =
        "mb-1.5 block text-[11px] font-semibold text-[var(--color-muted)]";

    function submit(event) {
        event.preventDefault();
        form.post(projects.store.url({ stage }), {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title={`Tugas Proyek Stage ${stage}`} />
            <LearnHubPageLayout
                authUser={auth.user}
                semester={semester}
                activeRoute="lesson"
            >
                <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-muted)]"
                >
                    <Link
                        href={learningPath.show.url()}
                        className="hover:text-[var(--color-forest)]"
                    >
                        Alur Belajar
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span className="text-[var(--color-ink)]">
                        Tugas Proyek Stage {stage}
                    </span>
                </nav>

                {flash?.status && (
                    <p
                        role="status"
                        className="rounded-xl border border-[var(--color-mint)] bg-[var(--color-mint)]/40 px-4 py-3 text-xs font-semibold text-[var(--color-forest-muted)]"
                    >
                        {flash.status}
                    </p>
                )}

                {assignment === null ? (
                    <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-white p-8 text-center">
                        <p className="text-sm font-semibold text-[var(--color-ink)]">
                            Belum ada tugas proyek untuk Stage {stage}.
                        </p>
                        <p className="mt-1 text-xs text-[var(--color-muted)]">
                            Kamu dapat langsung mengerjakan kuis.
                        </p>
                        <Link
                            href={quizzes.show.url({ stage })}
                            className="mt-4 inline-flex min-h-10 items-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white hover:bg-[var(--color-forest-muted)]"
                        >
                            Kerjakan Kuis Stage {stage}
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
                        <section className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
                            <span className="rounded-full bg-[var(--color-mint)] px-2.5 py-1 text-[10px] font-bold text-[var(--color-forest)]">
                                Stage {assignment.stage}
                            </span>
                            <h1 className="mt-3 text-lg font-bold text-[var(--color-ink)]">
                                {assignment.title}
                            </h1>
                            {assignment.description && (
                                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-[var(--color-muted)]">
                                    {assignment.description}
                                </p>
                            )}
                            <p className="mt-4 border-t border-[var(--color-border)] pt-3 text-[11px] font-semibold text-[var(--color-muted)]">
                                Tenggat: {formatDateTime(assignment.dueAt)}
                                {assignment.isOverdue && (
                                    <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-[9px] font-bold text-red-600">
                                        Terlewat
                                    </span>
                                )}
                            </p>
                        </section>

                        <aside className="flex flex-col gap-4">
                            {submission && (
                                <div className="rounded-2xl border border-[var(--color-mint)] bg-[var(--color-mint)]/30 p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-forest)]">
                                        Sudah diunggah
                                    </p>
                                    <p className="mt-2 truncate text-sm font-semibold text-[var(--color-ink)]">
                                        {submission.originalName}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-[var(--color-muted)]">
                                        {formatSize(submission.fileSize)} ·{" "}
                                        {formatDateTime(submission.submittedAt)}
                                    </p>
                                    <a
                                        href={submission.downloadUrl}
                                        className="mt-3 inline-flex min-h-9 items-center rounded-xl border border-[var(--color-border)] bg-white px-3 text-[11px] font-semibold text-[var(--color-forest-muted)] hover:bg-[var(--color-surface-soft)]"
                                    >
                                        Unduh berkas saya
                                    </a>
                                </div>
                            )}

                            <form
                                onSubmit={submit}
                                encType="multipart/form-data"
                                className="rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-sm"
                            >
                                <p className="text-sm font-bold text-[var(--color-ink)]">
                                    {submission
                                        ? "Ganti berkas tugas"
                                        : "Unggah berkas tugas"}
                                </p>
                                <div className="mt-3">
                                    <label className={labelClass}>
                                        Berkas (zip, pdf, doc, py, ipynb)
                                    </label>
                                    <input
                                        type="file"
                                        onChange={(e) =>
                                            form.setData(
                                                "file",
                                                e.target.files?.[0] ?? null,
                                            )
                                        }
                                        className="block w-full text-xs text-[var(--color-muted)] file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--color-mint)] file:px-3 file:py-2 file:text-[11px] file:font-semibold file:text-[var(--color-forest)]"
                                    />
                                    <InputError
                                        message={form.errors.file}
                                        className="mt-1"
                                    />
                                </div>
                                <div className="mt-3">
                                    <label className={labelClass}>
                                        Catatan (opsional)
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={form.data.notes}
                                        onChange={(e) =>
                                            form.setData(
                                                "notes",
                                                e.target.value,
                                            )
                                        }
                                        className={fieldClass}
                                    />
                                    <InputError
                                        message={form.errors.notes}
                                        className="mt-1"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)] disabled:opacity-50"
                                >
                                    {form.processing
                                        ? "Mengunggah..."
                                        : "Simpan Tugas"}
                                </button>
                            </form>

                            <Link
                                href={quizzes.show.url({ stage })}
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-white px-5 text-sm font-bold text-[var(--color-forest-muted)] transition-colors hover:bg-[var(--color-surface-soft)]"
                            >
                                Lanjut ke Kuis Stage {stage} →
                            </Link>

                            <p className="text-[10px] text-[var(--color-muted)]">
                                Kuis stage hanya dapat dibuka setelah tugas
                                proyek diunggah. Pastikan materi{" "}
                                <Link
                                    href={lessons.show.url(`${stage}.1`)}
                                    className="font-semibold underline"
                                >
                                    Stage {stage}
                                </Link>{" "}
                                telah selesai.
                            </p>
                        </aside>
                    </div>
                )}
            </LearnHubPageLayout>
        </>
    );
}
