import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";

/**
 * @param {{
 *   show: boolean,
 *   tasks: Array<{ id: number, order: number, title: string, dueAt?: string | null }>,
 *   uploadUrl: string,
 *   onClose: () => void,
 * }} props
 */
export default function PendingTasksModal({ show, tasks, uploadUrl, onClose }) {
    return (
        <Transition show={show} leave="duration-200">
            <Dialog
                as="div"
                className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-6"
                onClose={onClose}
            >
                <TransitionChild
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="absolute inset-0 bg-[var(--color-forest)]/60 backdrop-blur-sm" />
                </TransitionChild>

                <TransitionChild
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 translate-y-4 sm:scale-95"
                    enterTo="opacity-100 translate-y-0 sm:scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                    leaveTo="opacity-0 translate-y-4 sm:scale-95"
                >
                    <DialogPanel className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[var(--color-surface)] shadow-2xl">
                        <div className="p-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)]/30 text-2xl">
                                ⚠️
                            </div>
                            <h2 className="mt-4 text-lg font-extrabold uppercase tracking-wide text-[var(--color-forest)]">
                                Tugas Belum Dikerjakan
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                                Selesaikan seluruh tugas berikut sebelum
                                mengerjakan kuis.
                            </p>

                            <ul className="mt-4 flex flex-col gap-2">
                                {tasks.map((task) => (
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

                            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-xs font-semibold text-[var(--color-forest)] transition-colors hover:bg-[var(--color-surface-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-forest)]"
                                >
                                    Nanti
                                </button>
                                <a
                                    href={uploadUrl}
                                    className="inline-flex min-h-10 items-center justify-center rounded-xl bg-[var(--color-forest)] px-4 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-forest)] focus-visible:ring-offset-2"
                                >
                                    Kerjakan Tugas
                                </a>
                            </div>
                        </div>
                    </DialogPanel>
                </TransitionChild>
            </Dialog>
        </Transition>
    );
}
