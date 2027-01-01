const suggestions = [
    ["Syllabus", "/syllabus/"],
    ["Study notes", "/notes/"],
    ["Viva questions", "/viva-questions/"],
    ["Study tools", "/tools/"],
] as const;

export default function NotFound() {
    return (
        <section className="bond-recovery mx-auto max-w-xl px-5 py-12 text-center text-primary sm:py-20">
            <p className="font-mono text-sm font-bold tracking-widest">404 / BROKEN BOND</p>
            <h1 className="mt-2 font-display text-4xl font-black">Page not found</h1>
            <p className="mt-3">This link may have changed. Reconnect the atoms to find another study route.</p>
            <details className="my-5">
                <summary className="mx-auto w-fit cursor-pointer list-none rounded-xl font-bold">
                    <svg aria-hidden="true" viewBox="0 0 240 96" className="mx-auto w-56 max-w-full" fill="white" stroke="currentColor" strokeWidth="4">
                        <path d="M32 24L84 54M32 80L84 54M156 54L208 24M156 54L208 80" />
                        <path className="atom-link" d="M84 54H156" stroke="#4C6EF5" />
                        <circle cx="32" cy="24" r="12" /><circle cx="32" cy="80" r="9" />
                        <circle cx="208" cy="24" r="9" /><circle cx="208" cy="80" r="12" />
                        <circle cx="84" cy="54" r="17" fill="#4C6EF5" />
                        <circle cx="156" cy="54" r="17" fill="#10B981" />
                    </svg>
                    <span className="rounded-xl bg-primary px-5 py-3 text-white inline-block">
                        <span className="bond-open">Reconnect atoms</span>
                        <span className="bond-close">Hide suggestions</span>
                    </span>
                </summary>
                <nav aria-label="Suggested study pages" className="mt-4 grid grid-cols-2 gap-2">
                    {suggestions.map(([label, href]) => (
                        <a key={href} href={href} className="flex min-h-12 items-center justify-center rounded-xl border border-primary/25 bg-white p-2 font-bold hover:underline">{label}</a>
                    ))}
                </nav>
            </details>
            <form action="/search/" method="get" role="search" className="mt-7 text-left">
                <label htmlFor="recovery-query" className="font-bold">Search by subject, code or topic</label>
                <div className="mt-2 flex flex-wrap gap-2">
                    <input id="recovery-query" name="q" type="search" required placeholder="Try pharmacology" className="min-w-0 flex-auto rounded-xl border border-primary/50 px-3 py-3 text-base" />
                    <button type="submit" className="flex-auto rounded-xl bg-primary px-4 py-3 font-bold text-white">Search</button>
                </div>
            </form>
            <a href="/" className="mt-4 inline-block p-3 font-bold underline underline-offset-4">Back to home</a>
        </section>
    );
}
