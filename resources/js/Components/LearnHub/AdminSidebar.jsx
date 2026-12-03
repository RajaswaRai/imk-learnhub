import { Link } from "@inertiajs/react";
import { useState } from "react";
import admin from "@/routes/admin";
import { dashboard } from "@/routes";
import sandbox from "@/routes/sandbox";

const assetPath = "/images/learnhub-dashboard/";

const navigationItems = [
    {
        key: "academicYears",
        label: "Tahun Ajaran",
        href: admin.academicYears.index.url(),
        icon: "imgContainer19.svg",
    },
    {
        key: "projectAssignments",
        label: "Tugas Proyek",
        href: admin.projectAssignments.index.url(),
        icon: "imgContainer20.svg",
    },
];

/**
 * @param {{
 *   user: { name: string, email: string },
 *   activeRoute: 'academicYears' | 'projectAssignments',
 *   isOpen: boolean,
 *   onClose: () => void,
 * }} props
 */
export default function AdminSidebar({ user, activeRoute, isOpen, onClose }) {
    const initials = (user.name ?? "?")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="Tutup navigasi"
                    className="fixed inset-0 z-30 bg-[var(--color-ink)]/40 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                id="dashboard-navigation"
                aria-label="Navigasi admin"
                className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-[var(--color-border)] bg-[var(--color-canvas)] transition-transform duration-200 md:translate-x-0 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <Link
                    href={dashboard.url()}
                    aria-label="LearnHub, Dashboard"
                    onClick={onClose}
                    className="flex h-16 shrink-0 items-center gap-2 border-b border-[var(--color-border)]/70 px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-forest)]"
                >
                    <img
                        src={`${assetPath}imgAsset24X7.png`}
                        alt=""
                        className="h-[30px] w-[37px] object-contain"
                    />
                    <img
                        src={`${assetPath}imgAsset44X4.png`}
                        alt=""
                        className="h-[22px] w-[140px] object-contain"
                    />
                </Link>

                <div className="px-6 pb-2 pt-7 text-[11px] font-semibold tracking-[0.08em] text-[var(--color-muted)]">
                    PANEL ADMINISTRATOR
                </div>

                <nav aria-label="Menu admin" className="flex flex-col gap-1 px-2">
                    {navigationItems.map((item) => {
                        const isActive = item.key === activeRoute;

                        return (
                            <Link
                                key={item.key}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                onClick={onClose}
                                className={`flex h-10 items-center gap-2.5 rounded-xl px-4 text-[13px] font-semibold transition-colors hover:bg-[var(--color-mint)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-forest)] ${
                                    isActive
                                        ? "bg-[var(--color-mint)] text-[var(--color-forest-muted)]"
                                        : "text-[var(--color-muted)]"
                                }`}
                            >
                                <img
                                    src={`${assetPath}${item.icon}`}
                                    alt=""
                                    className="h-4 w-4 object-contain"
                                />
                                {item.label}
                            </Link>
                        );
                    })}

                    <Link
                        href={sandbox.index.url()}
                        onClick={onClose}
                        className="flex h-10 items-center gap-2.5 rounded-xl px-4 text-[13px] font-semibold text-[var(--color-muted)] transition-colors hover:bg-[var(--color-mint)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-forest)]"
                    >
                        <img
                            src={`${assetPath}imgContainer21.svg`}
                            alt=""
                            className="h-4 w-4 object-contain"
                        />
                        Sandbox Coding
                    </Link>
                </nav>

                <div className="mt-auto border-t border-[var(--color-border)]/70 px-4 py-4">
                    <p className="text-[11px] font-semibold text-[var(--color-ink)]">
                        {user.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--color-muted)]">
                        Administrator
                    </p>
                    <Link
                        href={dashboard.url()}
                        onClick={onClose}
                        className="mt-3 inline-flex min-h-9 items-center rounded-xl border border-[var(--color-border)] bg-white px-3 text-[11px] font-semibold text-[var(--color-forest-muted)] transition-colors hover:bg-[var(--color-surface-soft)]"
                    >
                        Kembali ke Dashboard
                    </Link>
                </div>
            </aside>
        </>
    );
}
