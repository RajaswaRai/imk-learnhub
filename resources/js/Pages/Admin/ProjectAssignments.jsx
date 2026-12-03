import AdminLayout from "@/Components/LearnHub/AdminLayout";
import ConfirmModal from "@/Components/LearnHub/ConfirmModal";
import InputError from "@/Components/InputError";
import TextInput from "@/Components/TextInput";
import admin from "@/routes/admin";
import { router, useForm } from "@inertiajs/react";
import { useState } from "react";

const emptyForm = {
    stage: "",
    title: "",
    description: "",
    due_at: "",
    is_published: true,
};

function formatDateTime(value) {
    if (!value) return "Tanpa tenggat";
    try {
        return new Date(value).toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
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
 *   assignments: Array<{ id: number, stage: number, title: string, description: string | null, dueAt: string | null, isPublished: boolean, submissionsCount: number }>,
 *   submissions: Array<{ id: number, stage: number, assignmentTitle: string, studentName: string | null, studentNrp: string | null, originalName: string, fileSize: number, notes: string | null, submittedAt: string, downloadUrl: string }>,
 *   flash?: { status?: string | null },
 * }} props
 */
export default function ProjectAssignments({
    auth,
    assignments,
    submissions,
    flash,
}) {
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [assignmentToDelete, setAssignmentToDelete] = useState(null);

    const form = useForm({ ...emptyForm });

    const fieldClass =
        "w-full rounded-lg border-0 bg-[var(--color-surface-soft)] px-4 py-2.5 text-sm text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)]";
    const labelClass =
        "mb-1.5 block text-[11px] font-semibold text-[var(--color-muted)]";

    function openCreate() {
        form.setData({ ...emptyForm });
        form.clearErrors();
        setEditingId(null);
        setShowForm(true);
    }

    function openEdit(assignment) {
        form.setData({
            stage: String(assignment.stage),
            title: assignment.title,
            description: assignment.description ?? "",
            due_at: assignment.dueAt ? assignment.dueAt.slice(0, 16) : "",
            is_published: assignment.isPublished,
        });
        form.clearErrors();
        setEditingId(assignment.id);
        setShowForm(true);
    }

    function submit(event) {
        event.preventDefault();
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setShowForm(false);
                setEditingId(null);
            },
        };

        if (editingId) {
            form.patch(admin.projectAssignments.update.url(editingId), options);
        } else {
            form.post(admin.projectAssignments.store.url(), options);
        }
    }

    function confirmDelete() {
        if (!assignmentToDelete) return;
        router.delete(
            admin.projectAssignments.destroy.url(assignmentToDelete.id),
            {
                preserveScroll: true,
                onFinish: () => setAssignmentToDelete(null),
            },
        );
    }

    return (
        <AdminLayout
            auth={auth}
            title="Tugas Proyek"
            activeRoute="projectAssignments"
        >
            <header className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-[var(--color-ink)] sm:text-[22px]">
                        Tugas Proyek per Stage
                    </h1>
                    <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                        Mahasiswa wajib mengunggah berkas proyek sebelum
                        mengerjakan kuis stage.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex min-h-10 items-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)]"
                >
                    + Tugas Proyek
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

            {showForm && (
                <form
                    onSubmit={submit}
                    className="grid gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-sm sm:grid-cols-2"
                >
                    <div>
                        <label className={labelClass}>Stage (1-8)</label>
                        <TextInput
                            type="number"
                            min="1"
                            max="8"
                            value={form.data.stage}
                            onChange={(e) =>
                                form.setData("stage", e.target.value)
                            }
                            className={fieldClass}
                            required
                        />
                        <InputError
                            message={form.errors.stage}
                            className="mt-1"
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Judul Tugas</label>
                        <TextInput
                            value={form.data.title}
                            onChange={(e) =>
                                form.setData("title", e.target.value)
                            }
                            className={fieldClass}
                            required
                        />
                        <InputError
                            message={form.errors.title}
                            className="mt-1"
                        />
                    </div>
                    <div className="sm:col-span-2">
                        <label className={labelClass}>Deskripsi</label>
                        <textarea
                            rows={3}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData("description", e.target.value)
                            }
                            className={fieldClass}
                        />
                        <InputError
                            message={form.errors.description}
                            className="mt-1"
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Tenggat</label>
                        <TextInput
                            type="datetime-local"
                            value={form.data.due_at}
                            onChange={(e) =>
                                form.setData("due_at", e.target.value)
                            }
                            className={fieldClass}
                        />
                        <InputError
                            message={form.errors.due_at}
                            className="mt-1"
                        />
                    </div>
                    <div className="flex items-end gap-3">
                        <label className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink)]">
                            <input
                                type="checkbox"
                                checked={form.data.is_published}
                                onChange={(e) =>
                                    form.setData(
                                        "is_published",
                                        e.target.checked,
                                    )
                                }
                                className="rounded border-[var(--color-border)] text-[var(--color-forest)] focus:ring-[var(--color-forest)]"
                            />
                            Terbitkan
                        </label>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="inline-flex min-h-10 items-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)] disabled:opacity-50"
                        >
                            {editingId ? "Perbarui" : "Simpan"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="inline-flex min-h-10 items-center rounded-xl border border-[var(--color-border)] bg-white px-4 text-xs font-semibold text-[var(--color-muted)] hover:bg-[var(--color-surface-soft)]"
                        >
                            Batal
                        </button>
                    </div>
                </form>
            )}

            <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {assignments.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-[var(--color-border)] bg-white p-8 text-center text-sm text-[var(--color-muted)] sm:col-span-2 lg:col-span-3">
                        Belum ada tugas proyek.
                    </p>
                ) : (
                    assignments.map((assignment) => (
                        <article
                            key={assignment.id}
                            className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className="rounded-full bg-[var(--color-mint)] px-2.5 py-1 text-[10px] font-bold text-[var(--color-forest)]">
                                    Stage {assignment.stage}
                                </span>
                                {!assignment.isPublished && (
                                    <span className="rounded-full bg-[var(--color-surface-soft)] px-2 py-0.5 text-[9px] font-bold text-[var(--color-muted)]">
                                        Draf
                                    </span>
                                )}
                            </div>
                            <h3 className="mt-3 text-sm font-bold text-[var(--color-ink)]">
                                {assignment.title}
                            </h3>
                            {assignment.description && (
                                <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-[var(--color-muted)]">
                                    {assignment.description}
                                </p>
                            )}
                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold text-[var(--color-muted)]">
                                <span>{formatDateTime(assignment.dueAt)}</span>
                                <span>
                                    {assignment.submissionsCount} terkumpul
                                </span>
                            </div>
                            <div className="mt-4 flex items-center gap-2 border-t border-[var(--color-border)] pt-3">
                                <button
                                    type="button"
                                    onClick={() => openEdit(assignment)}
                                    className="rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-[10px] font-semibold text-[var(--color-forest-muted)] hover:bg-[var(--color-surface-soft)]"
                                >
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setAssignmentToDelete(assignment)
                                    }
                                    className="rounded-lg border border-red-200 px-3 py-1.5 text-[10px] font-semibold text-red-600 hover:bg-red-50"
                                >
                                    Hapus
                                </button>
                            </div>
                        </article>
                    ))
                )}
            </section>

            <section aria-labelledby="submissions-heading" className="flex flex-col gap-3">
                <h2
                    id="submissions-heading"
                    className="text-sm font-bold text-[var(--color-ink)]"
                >
                    Submission Mahasiswa
                </h2>
                <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm">
                    <table className="min-w-full divide-y divide-[var(--color-border)] text-sm">
                        <thead className="bg-[var(--color-surface-soft)]">
                            <tr className="text-left text-[10px] uppercase tracking-wide text-[var(--color-muted)]">
                                <th className="px-4 py-3 font-bold">Mahasiswa</th>
                                <th className="px-4 py-3 font-bold">Stage</th>
                                <th className="px-4 py-3 font-bold">Berkas</th>
                                <th className="px-4 py-3 font-bold">Waktu</th>
                                <th className="px-4 py-3 font-bold text-right">
                                    Unduh
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-border)]">
                            {submissions.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-8 text-center text-xs text-[var(--color-muted)]"
                                    >
                                        Belum ada submission.
                                    </td>
                                </tr>
                            ) : (
                                submissions.map((submission) => (
                                    <tr key={submission.id}>
                                        <td className="px-4 py-3">
                                            <span className="block font-semibold text-[var(--color-ink)]">
                                                {submission.studentName ?? "-"}
                                            </span>
                                            <span className="text-[10px] text-[var(--color-muted)]">
                                                {submission.studentNrp ?? "-"}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-[var(--color-muted)]">
                                            {submission.stage}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="block max-w-52 truncate text-[var(--color-ink)]">
                                                {submission.originalName}
                                            </span>
                                            <span className="text-[10px] text-[var(--color-muted)]">
                                                {formatSize(submission.fileSize)}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-[11px] text-[var(--color-muted)]">
                                            {formatDateTime(submission.submittedAt)}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <a
                                                href={submission.downloadUrl}
                                                className="rounded-lg border border-[var(--color-border)] px-2 py-1 text-[10px] font-semibold text-[var(--color-forest-muted)] hover:bg-[var(--color-surface-soft)]"
                                            >
                                                Unduh
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            <ConfirmModal
                show={assignmentToDelete !== null}
                title="Hapus tugas proyek?"
                description={`Tugas "Stage ${assignmentToDelete?.stage ?? ""}" beserta submission mahasiswa akan dihapus.`}
                confirmLabel="Hapus"
                onConfirm={confirmDelete}
                onCancel={() => setAssignmentToDelete(null)}
            />
        </AdminLayout>
    );
}
