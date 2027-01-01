"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Activity,
  Atom,
  Network,
  ArrowRight,
  Beaker,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Droplets,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Layers,
  Shuffle,
  SkipForward,
  TestTubes,
} from "lucide-react";
import { entries, TOOL_TAGS, type Tool } from "@/lib/tools/catalog";
import { terms, type Card } from "@/lib/tools/study";
import { Copy, Field, ModeTabs, Select } from "./Controls";

const ICONS: Record<Exclude<Tool, "hub">, typeof Calculator> = {
  hplc: Cpu,
  titration: FlaskConical,
  spectro: Activity,
  beer: FlaskConical,
  dilution: Droplets,
  serialDilution: TestTubes,
  molarity: Beaker,
  exam: ClipboardCheck,
  sgpa: Calculator,
  cgpa: GraduationCap,
  dictionary: BookOpen,
  viva: Layers,
  knowledgeMap: Network,
  periodicTable: Atom,
};

const CATEGORIES = ["All", "Laboratory", "Exam prep", "Grades", "Study"];

export function Hub() {
  const [q, set] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = entries.slice(1).filter(([, [name, , category, description]]) => {
    const matchCat = cat === "All" || category === cat;
    const matchQ = [name, category, description]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-5">
      {/* Quick Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          [String(entries.length - 1), "Free Tools", "bg-[#EEF2FF] text-[#4C6EF5]"],
          ["0", "Login Needed", "bg-[#F0FDF4] text-[#15803D]"],
          ["20", "Sourced Terms", "bg-[#FFF7ED] text-[#C2410C]"],
          ["18", "Viva Cards", "bg-[#FAF5FF] text-[#7E22CE]"],
        ].map(([num, label, cls]) => (
          <div
            key={label}
            className={`rounded-2xl p-3.5 text-center ${cls}`}
          >
            <div className="font-display text-[22px] sm:text-[26px] font-black leading-none">
              {num}
            </div>
            <div className="mt-1 text-[11px] font-bold opacity-80">{label}</div>
          </div>
        ))}
      </div>

      {/* Search + Category Filter */}
      <div className="space-y-3">
        <Field
          text
          label="Search all pharmacy tools"
          placeholder="Try UV-Vis, GPAT, SGPA, HPLC, viva..."
          value={q}
          set={set}
        />
        <div
          role="tablist"
          aria-label="Filter tools by category"
          className="flex gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap"
        >
          {CATEGORIES.map((c) => {
            const active = c === cat;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-[13px] font-bold transition ${
                  active
                    ? "bg-primary text-white"
                    : "border border-border-soft bg-surface/70 text-primary hover:border-secondary hover:bg-surface"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tool Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(([id, [name, path, category, description]]) => {
            const key = id as Exclude<Tool, "hub">;
            const Icon = ICONS[key];
            const tags = TOOL_TAGS[key];
            return (
              <Link
                key={id}
                href={path}
                className="group flex flex-col rounded-2xl border border-border-soft bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-secondary hover:shadow-card"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-secondary transition group-hover:bg-secondary group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                    {category}
                  </span>
                  <ArrowRight
                    className="ml-auto h-4 w-4 text-text-muted transition group-hover:translate-x-0.5 group-hover:text-secondary"
                    aria-hidden
                  />
                </div>
                <h2 className="mt-3.5 font-display text-[18px] font-black text-primary leading-snug group-hover:text-secondary transition">
                  {name}
                </h2>
                <p className="mt-1.5 flex-1 text-left font-sans text-[13px] leading-relaxed text-[#475569]">
                  {description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-surface px-2.5 py-1 text-[11px] font-semibold text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <p
          role="status"
          className="rounded-2xl border border-border-soft bg-surface/50 p-6 text-center text-[14px] font-semibold text-text-muted"
        >
          No matching tools found. Try a shorter keyword or switch to All categories.
        </p>
      )}
    </div>
  );
}

const unique = (items: string[]) => Array.from(new Set(items));

export function Dictionary() {
  const [q, set] = useState(""),
    [cat, filter] = useState("All categories"),
    [letter, pick] = useState("All");
  const list = terms.filter(
    (t) =>
      (letter === "All" || t.code.toUpperCase().startsWith(letter)) &&
      (cat === "All categories" || t.category === cat) &&
      [t.code, t.name, t.definition, t.related]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
        <div className="sm:col-span-7">
          <Field
            text
            label="Search abbreviation or full form"
            placeholder="Search ADR, CAPA, OOS, HPLC, chromatography..."
            value={q}
            set={set}
          />
        </div>
        <div className="sm:col-span-5">
          <Select
            label="Category"
            options={["All categories", ...unique(terms.map((t) => t.category))]}
            value={cat}
            set={filter}
          />
        </div>
      </div>

      {/* A-Z quick jump pills */}
      <div
        aria-label="Filter by starting letter"
        className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap"
      >
        {["All", ...unique(terms.map((t) => t.code[0].toUpperCase()))].map(
          (l) => {
            const active = letter === l;
            return (
              <button
                key={l}
                type="button"
                aria-pressed={active}
                onClick={() => pick(l)}
                className={`min-h-[40px] min-w-[40px] shrink-0 rounded-lg px-2.5 text-[12px] font-bold transition ${
                  active
                    ? "bg-primary text-white"
                    : "border border-border-soft bg-surface/70 text-primary hover:border-secondary"
                }`}
              >
                {l}
              </button>
            );
          },
        )}
      </div>

      <p role="status" className="text-left text-[13px] font-bold text-text-muted">
        Showing {list.length} sourced {list.length === 1 ? "term" : "terms"}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.length === 0 ? (
          <div className="md:col-span-2 rounded-2xl border border-border-soft bg-surface/50 p-6 text-center space-y-3">
            <p className="text-[14px] font-bold text-primary">
              No matching abbreviations found.
            </p>
            <p className="text-[13px] text-text-muted">
              Try a shorter keyword or reset your filters to view all {terms.length} sourced terms.
            </p>
            <button
              type="button"
              onClick={() => {
                set("");
                filter("All categories");
                pick("All");
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-5 py-2 text-[13px] font-bold text-white transition hover:bg-secondary"
            >
              Clear all filters
            </button>
          </div>
        ) : (
        list.map((t) => (
          <section
            key={t.code}
            className="flex flex-col rounded-2xl border border-border-soft bg-white p-5 transition hover:border-secondary/60 hover:shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-primary px-2.5 py-1 font-mono text-[13px] font-bold text-white">
                {t.code}
              </span>
              <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-secondary">
                {t.category}
              </span>
            </div>
            <h2 className="mt-3 font-display text-[18px] font-black text-primary leading-snug">
              {t.name}
            </h2>
            <p className="mt-1.5 text-left font-sans text-[14px] leading-relaxed text-[#334155]">
              {t.definition}
            </p>
            <p className="mt-2.5 rounded-xl bg-surface/60 px-3.5 py-2.5 text-left text-[13px] text-[#334155]">
              <strong className="text-primary">Example:</strong> {t.example}
            </p>
            <p className="mt-2.5 text-left text-[12px] font-semibold text-text-muted">
              Related: <span className="text-primary">{t.related}</span>
            </p>
            <div className="mt-auto pt-4 flex flex-wrap items-center gap-2">
              <Copy
                value={[t.code, t.name, t.definition, t.example, t.url].join(
                  "\n",
                )}
              />
              <cite className="not-italic">
                <a
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                >
                  Source
                  <ExternalLink className="h-3.5 w-3.5 text-secondary" aria-hidden />
                </a>
              </cite>
            </div>
          </section>
        ))
        )}
      </div>
    </div>
  );
}

const storage = "pc-viva-v1";

export function Viva({ cards }: { cards: Card[] }) {
  const [sem, semester] = useState("All semesters"),
    [sub, subject] = useState("All subjects"),
    [mode, set] = useState("Read"),
    [current, choose] = useState(""),
    [flipped, setFlipped] = useState(false),
    [known, mark] = useState<string[]>([]),
    [warning, warn] = useState("");

  useEffect(() => {
    try {
      const data: unknown = JSON.parse(localStorage.getItem(storage) ?? "[]");
      if (Array.isArray(data)) mark(data.filter((v) => typeof v === "string"));
    } catch {
      warn("Progress available for this session only.");
    }
  }, []);

  const pool = cards.filter((c) => sem === "All semesters" || c.sem === sem);
  const list = pool.filter(
    (c) =>
      (sub === "All subjects" || c.subject === sub) &&
      (mode !== "Revision" || !known.includes(c.q)),
  );
  const active = list.find((c) => c.q === current) ?? list[0];
  const learnedCount = cards.filter((c) => known.includes(c.q)).length;
  const pct = cards.length ? (100 * learnedCount) / cards.length : 0;

  return (
    <div className="space-y-5">
      {/* Progress Bar Card */}
      <div className="rounded-2xl border border-border-soft bg-surface/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-bold text-primary">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" aria-hidden />
            {learnedCount} of {cards.length} learned on this device
          </span>
          <span className="font-mono text-secondary">{Math.round(pct)}%</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white border border-border-soft">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4C6EF5] to-[#10B981] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        {warning && (
          <p role="status" className="mt-2 text-[12px] text-[#B45309]">
            {warning}
          </p>
        )}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <Select
          label="Semester"
          options={["All semesters", ...unique(cards.map((c) => c.sem))]}
          value={sem}
          set={(v) => {
            semester(v);
            subject("All subjects");
          }}
        />
        <Select
          label="Subject"
          options={["All subjects", ...unique(pool.map((c) => c.subject))]}
          value={sub}
          set={subject}
        />
      </div>

      <ModeTabs
        label="Practice mode"
        options={["Read", "Flashcards", "Exam", "Revision"]}
        value={mode}
        set={(m) => {
          set(m);
          setFlipped(false);
        }}
      />

      {list.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              set(mode === "Read" ? "Flashcards" : mode);
              setFlipped(false);
              choose(
                list[
                  (list.indexOf(active) +
                    1 +
                    Math.floor(Math.random() * Math.max(1, list.length - 1))) %
                    list.length
                ].q,
              );
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-[13px] font-bold text-white transition hover:bg-secondary"
          >
            <Shuffle className="h-4 w-4" aria-hidden />
            Random Card
          </button>
          {mode !== "Read" && (
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                choose(list[(list.indexOf(active) + 1) % list.length].q);
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-soft bg-white px-4 py-2 text-[13px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
            >
              <SkipForward className="h-4 w-4" aria-hidden />
              Next Card ({list.indexOf(active) + 1}/{list.length})
            </button>
          )}
        </div>
      ) : (
        <p className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-5 text-center text-[14px] font-bold text-[#15803D]">
          Revision complete for this selection!
        </p>
      )}

      <div className={mode === "Read" ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "max-w-[680px] mx-auto"}>
        {(mode === "Read"
          ? list
          : list.slice(list.indexOf(active), list.indexOf(active) + 1)
        ).map((c) => {
          const isKnown = known.includes(c.q);
          const isInteractiveFlip = mode === "Flashcards" || mode === "Revision";
          return (
            <section
              key={mode + c.q}
              className="flex flex-col rounded-2xl border border-border-soft bg-white p-5 sm:p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-secondary">
                  {c.sem} · {c.subject}
                </span>
                <div className="flex items-center gap-2">
                  {isInteractiveFlip && (
                    <span className="font-mono text-[11px] font-bold text-text-muted">
                      Card {list.indexOf(active) + 1} / {list.length}
                    </span>
                  )}
                  {isKnown && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden />
                      Learned
                    </span>
                  )}
                </div>
              </div>

              {isInteractiveFlip ? (
                <div className="flip-scene">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={flipped}
                    aria-label={
                      flipped
                        ? "Flashcard showing answer. Tap or press Enter to flip back to question."
                        : "Flashcard showing question. Tap or press Enter to flip and see answer."
                    }
                    onClick={() => setFlipped((f) => !f)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setFlipped((f) => !f);
                      }
                    }}
                    className={`flip-card min-h-[240px] sm:min-h-[260px] rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/30 ${
                      flipped ? "is-flipped" : ""
                    }`}
                  >
                    {/* Front Face (Question) */}
                    <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-border-soft bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF2FF] p-6 sm:p-8 text-center shadow-card">
                      <span className="mb-3 rounded-full bg-secondary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secondary">
                        Question
                      </span>
                      <h2 className="font-display text-[20px] sm:text-[24px] font-black text-primary leading-snug">
                        {c.q}
                      </h2>
                      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white px-3.5 py-1.5 text-[12px] font-bold text-text-muted shadow-sm">
                        Tap card to flip
                      </span>
                    </div>

                    {/* Back Face (Answer) */}
                    <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#3B5BDB]/40 bg-gradient-to-br from-[#1A2B6B] via-[#243B8A] to-[#3B5BDB] p-6 sm:p-8 text-center text-white shadow-card">
                      <span className="mb-3 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#BFDBFE]">
                        Answer
                      </span>
                      <p className="max-w-[520px] text-center font-sans text-[15px] sm:text-[17px] font-medium leading-relaxed text-white">
                        {c.a}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-[12px] font-bold text-white/90">
                        Tap to see question again
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-[19px] sm:text-[21px] font-black text-primary leading-snug">
                    {c.q}
                  </h2>
                  <div className="mt-3 flex-1">
                    {mode === "Exam" ? (
                      <p className="rounded-xl border border-dashed border-border-soft bg-surface/50 p-4 text-left text-[14px] font-medium text-text-muted">
                        Answer aloud first, then switch to Flashcards to check your
                        explanation.
                      </p>
                    ) : (
                      <p className="text-left font-sans text-[14px] leading-relaxed text-[#334155]">
                        {c.a}
                      </p>
                    )}
                  </div>
                </>
              )}

              <div className="mt-4 pt-3 border-t border-border-soft flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = isKnown
                      ? known.filter((x) => x !== c.q)
                      : [...known, c.q];
                    mark(next);
                    try {
                      localStorage.setItem(storage, JSON.stringify(next));
                    } catch {
                      warn("Progress available for this session only.");
                    }
                  }}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-bold transition ${
                    isKnown
                      ? "bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]"
                      : "bg-primary text-white hover:bg-secondary"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                  {isKnown ? "Review again" : "Mark learned"}
                </button>
                {mode !== "Exam" && <Copy value={`${c.q} ${c.a}`} />}
                <Copy share value={mode === "Exam" ? c.q : `${c.q} ${c.a}`} />
                <a
                  href={c.url}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                >
                  {c.url.startsWith("/") ? "Practical file" : "Source"}
                  <ExternalLink className="h-3.5 w-3.5 text-secondary" aria-hidden />
                </a>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
