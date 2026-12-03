import { Head } from "@inertiajs/react";
import { useState } from "react";
import AdminSidebar from "@/Components/LearnHub/AdminSidebar";
import DashboardHeader from "@/Components/LearnHub/DashboardHeader";

/**
 * @param {{
 *   auth: { user: { name: string, email: string } },
 *   title: string,
 *   activeRoute: 'academicYears' | 'projectAssignments',
 *   children: import('react').ReactNode,
 * }} props
 */
export default function AdminLayout({
    auth,
    title,
    activeRoute,
    children,
}) {
    const [searchValue, setSearchValue] = useState("");
    const [isNavigationOpen, setIsNavigationOpen] = useState(false);

    return (
        <>
            <Head title={title} />

            <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
                <AdminSidebar
                    user={auth.user}
                    activeRoute={activeRoute}
                    isOpen={isNavigationOpen}
                    onClose={() => setIsNavigationOpen(false)}
                />
                <DashboardHeader
                    user={auth.user}
                    semester="Panel Administrator"
                    searchValue={searchValue}
                    onSearchChange={setSearchValue}
                    isNavigationOpen={isNavigationOpen}
                    onMenuToggle={() =>
                        setIsNavigationOpen((previousState) => !previousState)
                    }
                />

                <main className="min-h-screen pt-16 md:pl-60">
                    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                        {children}
                    </div>
                </main>
            </div>
        </>
    );
}
