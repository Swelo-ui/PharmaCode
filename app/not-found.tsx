import { WrongDoseBottle } from "@/components/WrongDoseBottle";

const suggestions = [
    ["Syllabus", "/syllabus/"],
    ["Study notes", "/notes/"],
    ["Viva questions", "/viva-questions/"],
    ["Study tools", "/tools/"],
] as const;

export default function NotFound() {
    return (
        <section className="mx-auto max-w-xl px-5 py-12 text-center text-primary sm:py-16">
            <p className="font-mono text-xs sm:text-sm font-bold tracking-widest text-[#4C6EF5]">
                404 / EXPIRED OR WRONG DOSE
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-black text-[#0F1D5C]">
                Page not found
            </h1>
            <p className="mt-2.5 font-sans text-[14.5px] text-[#50658A]">
                This link may have moved or expired. Pick a fresh study route below or search for your subject.
            </p>

            <WrongDoseBottle />

            <nav aria-label="Suggested study pages" className="mt-5 grid grid-cols-2 gap-2.5">
                {suggestions.map(([label, href]) => (
                    <a
                        key={href}
                        href={href}
                        className="flex min-h-[48px] items-center justify-center rounded-xl border border-[#C7D7FE] bg-white px-3 py-2 font-display text-[14px] font-bold text-[#1A2B6B] shadow-xs transition-all hover:border-[#4C6EF5] hover:bg-[#F0F4FF]"
                    >
                        {label}
                    </a>
                ))}
            </nav>

            <form action="/search/" method="get" role="search" className="mt-7 text-left">
                <label htmlFor="recovery-query" className="font-display text-[14px] font-bold text-[#1A2B6B]">
                    Search by subject, code or topic
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                    <input
                        id="recovery-query"
                        name="q"
                        type="search"
                        required
                        placeholder="Try pharmacology or BP101T"
                        className="min-w-0 min-h-[44px] flex-auto rounded-xl border border-[#C7D7FE] bg-white px-3.5 py-2.5 text-base text-[#1A2B6B] focus:border-[#4C6EF5] focus:outline-none focus:ring-2 focus:ring-[#4C6EF5]/20"
                    />
                    <button
                        type="submit"
                        className="min-h-[44px] flex-auto sm:flex-none rounded-xl bg-[#0F1D5C] px-5 py-2.5 font-display text-[14px] font-bold text-white transition-colors hover:bg-[#1A2B6B]"
                    >
                        Search
                    </button>
                </div>
            </form>

            <a
                href="/"
                className="mt-5 inline-flex min-h-[44px] items-center px-3 font-sans text-[14px] font-bold text-[#1A2B6B] underline underline-offset-4 hover:text-[#4C6EF5]"
            >
                Back to home
            </a>
        </section>
    );
}
