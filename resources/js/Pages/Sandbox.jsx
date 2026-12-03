import LearnHubPageLayout from "@/Components/LearnHub/LearnHubPageLayout";
import sandbox from "@/routes/sandbox";
import { python } from "@codemirror/lang-python";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import CodeMirror from "@uiw/react-codemirror";
import { Head } from "@inertiajs/react";
import { useEffect, useState } from "react";

/**
 * @param {{
 *   auth: { user: { name: string, email: string } },
 *   semester: string,
 *   currentStage: number,
 *   starterCode: string,
 *   timeoutSeconds: number,
 * }} props
 */
export default function Sandbox({
    auth,
    semester,
    currentStage,
    starterCode,
    timeoutSeconds,
}) {
    const [code, setCode] = useState(starterCode);
    const [result, setResult] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        function handleKeyDown(event) {
            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                event.preventDefault();
                runCode();
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    });

    async function runCode() {
        if (isRunning) return;
        setIsRunning(true);
        setError(null);

        try {
            const response = await window.axios.post(sandbox.run.url(), {
                code,
            });
            setResult(response.data);
        } catch (requestError) {
            const message =
                requestError?.response?.data?.message ??
                "Gagal menjalankan kode. Coba lagi.";
            setError(message);
        } finally {
            setIsRunning(false);
        }
    }

    return (
        <>
            <Head title="Sandbox Coding" />
            <LearnHubPageLayout
                authUser={auth.user}
                semester={semester}
                activeRoute="lesson"
            >
                <header className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-[var(--color-ink)] sm:text-[22px]">
                            Sandbox Coding Python
                        </h1>
                        <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                            Tulis dan jalankan kode Python langsung dari
                            browser. Batas waktu {timeoutSeconds} detik.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setCode(starterCode)}
                            className="inline-flex min-h-10 items-center rounded-xl border border-[var(--color-border)] bg-white px-4 text-xs font-semibold text-[var(--color-muted)] transition-colors hover:bg-[var(--color-surface-soft)]"
                        >
                            Reset
                        </button>
                        <button
                            type="button"
                            onClick={runCode}
                            disabled={isRunning}
                            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 text-xs font-bold text-white transition-colors hover:bg-[var(--color-forest-muted)] disabled:opacity-50"
                        >
                            {isRunning ? "Menjalankan..." : "▶ Jalankan"}
                        </button>
                    </div>
                </header>

                <div className="grid gap-4 lg:grid-cols-2">
                    <section className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[#0f1f1a] shadow-sm">
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                            <span className="text-[11px] font-semibold text-white/70">
                                main.py
                            </span>
                            <span className="text-[10px] text-white/40">
                                Ctrl/Cmd + Enter untuk menjalankan
                            </span>
                        </div>
                        <CodeMirror
                            value={code}
                            onChange={setCode}
                            extensions={[python()]}
                            theme={vscodeDark}
                            height="384px"
                            basicSetup={{
                                lineNumbers: true,
                                highlightActiveLine: true,
                                bracketMatching: true,
                                closeBrackets: true,
                                autocompletion: true,
                                indentOnInput: true,
                                tabSize: 4,
                            }}
                            placeholder="# Tulis kode Python di sini..."
                            aria-label="Editor kode Python"
                            className="min-h-96 flex-1 text-[13px]"
                        />
                    </section>

                    <section className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-2.5">
                            <span className="text-[11px] font-semibold text-[var(--color-ink)]">
                                Output
                            </span>
                            {result && (
                                <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                        result.timed_out || result.exit_code !== 0
                                            ? "bg-red-100 text-red-600"
                                            : "bg-[var(--color-mint)] text-[var(--color-forest)]"
                                    }`}
                                >
                                    {result.timed_out
                                        ? "Timeout"
                                        : result.exit_code === 0
                                          ? "Sukses"
                                          : `Exit ${result.exit_code}`}{" "}
                                    · {result.duration_ms} ms
                                </span>
                            )}
                        </div>

                        <div className="min-h-96 flex-1 overflow-auto bg-[#0f1f1a] px-4 py-3">
                            {error && (
                                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-red-400">
                                    {error}
                                </pre>
                            )}

                            {!error && !result && (
                                <p className="font-mono text-[13px] text-white/40">
                                    # Tekan "Jalankan" untuk melihat hasil.
                                </p>
                            )}

                            {!error && result && (
                                <div className="flex flex-col gap-3">
                                    {result.stdout && (
                                        <pre className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-[#e6f1ec]">
                                            {result.stdout}
                                        </pre>
                                    )}
                                    {result.stderr && (
                                        <pre className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-red-400">
                                            {result.stderr}
                                        </pre>
                                    )}
                                    {!result.stdout && !result.stderr && (
                                        <p className="font-mono text-[13px] text-white/40">
                                            # Program selesai tanpa output.
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                <p className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[11px] leading-5 text-[var(--color-muted)]">
                    Catatan: sandbox ini menjalankan kode pada server lokal untuk
                    latihan Stage {currentStage}. Hindari menulis kode yang
                    menghapus berkas atau mengakses jaringan.
                </p>
            </LearnHubPageLayout>
        </>
    );
}
