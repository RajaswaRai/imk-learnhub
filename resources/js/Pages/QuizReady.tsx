import LearnHubPageLayout from "@/Components/LearnHub/LearnHubPageLayout";
import learningPath from "@/routes/learning-path";
import quizzes from "@/routes/quizzes";
import { Head, Link } from "@inertiajs/react";

type PendingTask = {
    id: number;
    order: number;
    title: string;
    dueAt: string | null;
};

type QuizReadyProps = {
    auth: { user: { name: string; email: string } };
    semester: string;
    stage: number;
    pendingTasks: PendingTask[];
    uploadUrl: string;
    quiz?: {
        title: string;
        description: string;
        topics: string[];
        timeLimitMinutes: number;
        questionCount: number;
        passingScore: number;
        passingCorrectCount: number;
        bestScore: number | null;
        passed: boolean;
        startUrl: string;
    };
};

export default function QuizReady({
    auth,
    semester,
    stage,
    pendingTasks,
    uploadUrl,
    quiz,
}: QuizReadyProps) {
    const hasPending = pendingTasks.length > 0;

    return (
        <>
            <Head
                title={
                    hasPending
                        ? `Tugas Stage ${stage}`
                        : `Siap Mengerjakan Kuis Stage ${stage}?`
                }
            />
            <LearnHubPageLayout
                authUser={auth.user}
                semester={semester}
                activeRoute="learningPath"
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
                        {hasPending
                            ? `Tugas Stage ${stage}`
                            : `Kuis Stage ${stage}`}
                    </span>
                </nav>

                {hasPending ? (
                    <section className="mx-auto w-full max-w-xl rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm sm:p-8">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)]/30 text-2xl">
                            ⚠️
                        </div>
                        <h1 className="mt-4 text-xl font-extrabold uppercase tracking-wide text-[var(--color-forest)]">
                            Tugas Belum Dikerjakan
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                            Kamu harus menyelesaikan seluruh tugas proyek Stage{" "}
                            {stage} sebelum bisa mengerjakan kuis.
                        </p>

                        <ul className="mt-4 flex flex-col gap-2">
                            {pendingTasks.map((task) => (
                                <li
                                    key={task.id}
                                    className="flex items-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-3 py-2.5"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/40 text-[10px] font-bold text-[var(--color-forest)]"
                                    >
                                        {task.order}
                                    </span>
                                    <span className="min-w-0 truncate text-sm font-semibold text-[var(--color-ink)]">
                                        Tugas {task.order}: {task.title}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href={uploadUrl}
                            className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--color-forest)] px-5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)]"
                        >
                            Kerjakan Tugas Sekarang
                        </Link>
                    </section>
                ) : (
                    quiz && (
                        <section className="mx-auto w-full max-w-2xl rounded-2xl border border-[var(--color-border)] bg-white p-6 text-center shadow-sm sm:p-10">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-mint)] text-3xl">
                                📝
                            </div>
                            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--color-forest)] sm:text-3xl">
                                Are you ready?
                            </h1>
                            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                                {quiz.description}
                            </p>

                            <dl className="mt-6 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
                                <SummaryItem
                                    label="Jumlah Soal"
                                    value={`${quiz.questionCount}`}
                                />
                                <SummaryItem
                                    label="Waktu"
                                    value={`${quiz.timeLimitMinutes} menit`}
                                />
                                <SummaryItem
                                    label="Nilai Lulus"
                                    value={`${quiz.passingScore}`}
                                />
                                <SummaryItem
                                    label="Skor Terbaikmu"
                                    value={
                                        quiz.bestScore === null
                                            ? "-"
                                            : `${quiz.bestScore}`
                                    }
                                />
                            </dl>

                            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                                <Link
                                    href={learningPath.show.url()}
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white px-5 text-sm font-semibold text-[var(--color-muted)] transition-colors hover:bg-[var(--color-surface-soft)]"
                                >
                                    Nanti Dulu
                                </Link>
                                <Link
                                    href={quiz.startUrl}
                                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-6 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)]"
                                >
                                    ▶ Mulai Quiz
                                </Link>
                            </div>

                            <p className="mt-4 text-[11px] text-[var(--color-muted)]">
                                Timer {quiz.timeLimitMinutes} menit akan mulai
                                berjalan setelah kamu menekan "Mulai Quiz".
                                Pastikan koneksi stabil.
                            </p>
                        </section>
                    )
                )}
            </LearnHubPageLayout>
        </>
    );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-3 py-2.5">
            <dt className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-muted)]">
                {label}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-[var(--color-ink)]">
                {value}
            </dd>
        </div>
    );
}
