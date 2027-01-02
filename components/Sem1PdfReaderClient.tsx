"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import {
    Download,
    ChevronLeft,
    ChevronRight,
    ZoomIn,
    ZoomOut,
    FileText,
    CheckCircle2,
    Circle,
    BookOpen,
    Smartphone,
    Loader2,
} from "lucide-react";
import { restore, toggleBookmark, previews } from "./sem1ReaderState";
import { Sem1PagePreview } from "./Sem1PagePreview";
import { playStoreUrl } from "@/lib/site";

interface Sem1PdfReaderClientProps {
    code: string;
    unitNum: number;
    unitTitle: string;
    pdfPath: string;
    fileSize: string;
    pageCount: number;
    toc: string[];
}

export function Sem1PdfReaderClient(props: Sem1PdfReaderClientProps) {
    return <Reader key={`${props.code}:${props.unitNum}:${props.pdfPath}`} {...props} />;
}

const control = "min-h-[44px] min-w-[44px] rounded-lg border border-[#CBD5E1] bg-white px-3 text-xs font-bold text-[#1A2B6B] hover:border-[#4C6EF5] focus-visible:outline-2 focus-visible:outline-blue-700 disabled:opacity-40";

function Reader({
    code,
    unitNum,
    unitTitle,
    pdfPath,
    fileSize,
    pageCount,
    toc,
}: Sem1PdfReaderClientProps) {
    const [readerOpen, setReaderOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(pageCount);
    const [zoom, setZoom] = useState(1.0);

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const touchStartXRef = useRef<number | null>(null);
    const touchStartYRef = useRef<number | null>(null);
    const pdfDocRef = useRef<PDFDocumentProxy | null>(null);

    const storageKey = `pharmacode:sem1:reader:${code}:${unitNum}`;
    const [bookmarks, setBookmarks] = useState<number[]>([]);
    const [showPages, setShowPages] = useState(false);
    const [temporary, setTemporary] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const [canExpand, setCanExpand] = useState(false);
    const [width, setWidth] = useState(0);
    const panel = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!readerOpen) return;
        setCanExpand(Boolean(document.fullscreenEnabled && panel.current?.requestFullscreen));
        const sync = () => setFullscreen(document.fullscreenElement === panel.current);
        document.addEventListener("fullscreenchange", sync);
        return () => document.removeEventListener("fullscreenchange", sync);
    }, [readerOpen]);

    useEffect(() => {
        if (!readerOpen || !containerRef.current || typeof ResizeObserver === "undefined") return;
        const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [readerOpen]);

    useEffect(() => {
        if (!readerOpen || loading || !pdfDocRef.current) return;
        try {
            localStorage.setItem(storageKey, JSON.stringify({ page: currentPage, bookmarks }));
        } catch {
            setTemporary(true);
        }
    }, [readerOpen, loading, storageKey, currentPage, bookmarks]);

    // Load PDF document lazily when reader opens
    useEffect(() => {
        if (!readerOpen || pdfDocRef.current) return;
        let cancelled = false;
        setLoading(true);
        setError(null);

        (async () => {
            try {
                const pdfjs = await import("pdfjs-dist");
                if (cancelled) return;
                pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

                // Serve PDFs directly from Cloudflare R2 CDN (zero Vercel storage & egress).
                const task = pdfjs.getDocument({ url: pdfPath });
                const doc = await task.promise;

                if (cancelled) {
                    void doc.destroy();
                    return;
                }
                pdfDocRef.current = doc;
                setTotalPages(doc.numPages);
                try {
                    const saved = restore(localStorage.getItem(storageKey), doc.numPages);
                    setCurrentPage(saved.page);
                    setBookmarks(saved.bookmarks);
                } catch {
                    setTemporary(true);
                }
                setLoading(false);
            } catch {
                if (!cancelled) {
                    setError("Could not load the interactive PDF preview. You can still download the PDF below.");
                    setLoading(false);
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [readerOpen, pdfPath, storageKey]);

    useEffect(() => () => {
        void pdfDocRef.current?.destroy();
        pdfDocRef.current = null;
    }, [pdfPath]);

    // Render active page to HiDPI canvas
    useEffect(() => {
        const doc = pdfDocRef.current;
        if (!readerOpen || !doc || !canvasRef.current) return;
        let cancelled = false;
        let renderTask: { cancel: () => void; promise: Promise<unknown> } | null = null;

        (async () => {
            try {
                const page = await doc.getPage(currentPage);
                if (cancelled || !canvasRef.current) return;

                const baseViewport = page.getViewport({ scale: 1 });
                const available = width || containerRef.current?.clientWidth || 320;
                const scale = available * zoom * Math.min(window.devicePixelRatio || 1, 2) / baseViewport.width;
                const pixelLimit = Math.sqrt(6000000 / (baseViewport.width * baseViewport.height));
                const viewport = page.getViewport({ scale: Math.min(scale, pixelLimit) });
                const canvas = canvasRef.current;
                const ctx = canvas.getContext("2d");
                if (!ctx) throw new Error("Canvas unavailable");

                canvas.width = Math.floor(viewport.width);
                canvas.height = Math.floor(viewport.height);
                // CSS tracks the available width; the backing bitmap retains its HiDPI resolution.

                const task = page.render({ canvasContext: ctx, viewport });
                renderTask = task;
                await task.promise;
            } catch {
                if (!cancelled) setError("Could not display this page. You can still download the PDF below.");
            }
        })();

        return () => {
            cancelled = true;
            if (renderTask) {
                try {
                    renderTask.cancel();
                } catch {
                    // noop
                }
            }
        };
    }, [readerOpen, currentPage, zoom, loading, width]);

    const goPrev = () => setCurrentPage((p) => Math.max(1, p - 1));
    const goNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = null;
        if (e.touches.length !== 1 || zoom > 1.05) return; // allow panning when zoomed in
        touchStartXRef.current = e.touches[0].clientX;
        touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartXRef.current === null || touchStartYRef.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartXRef.current;
        const dy = e.changedTouches[0].clientY - touchStartYRef.current;
        touchStartXRef.current = null;
        touchStartYRef.current = null;
        // Horizontal swipe threshold (ignore vertical page scrolling)
        if (zoom <= 1 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0) goNext();
            else goPrev();
        }
    };

    return (
        <div id="pdf-reader-section" className="space-y-5 scroll-mt-24">
            {/* Modern Custom PharmaCode PDF Reader (edge-to-edge on Android!) */}
            <div className="-mx-4 sm:mx-0 rounded-none sm:rounded-[20px] border-y sm:border border-[#C7D2FE] bg-white shadow-sm overflow-hidden">
                {/* Reader Header Bar */}
                <div className="bg-gradient-to-r from-[#1A2B6B] to-[#2B439E] px-4 sm:px-6 py-4 text-white">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="min-w-0">
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-white/95 mb-1.5">
                                <BookOpen size={12} aria-hidden="true" />
                                PharmaCode In-Page PDF Reader
                            </div>
                            <h2 className="font-display text-[17px] sm:text-[20px] font-black leading-snug truncate">
                                {code} Unit {unitNum}: {unitTitle}
                            </h2>
                            <p className="font-sans text-[12px] text-white/80 mt-0.5">
                                {pageCount} Formatted Pages · {fileSize} · Works on Android &amp; PC
                            </p>
                        </div>
                        <button
                            type="button"
                            aria-expanded={readerOpen}
                            onClick={() => {
                                setError(null);
                                setFullscreen(false);
                                setReaderOpen(v => !v);
                            }}
                            className="shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 font-sans text-[13px] font-bold text-[#1A2B6B] shadow-sm hover:bg-[#EEF2FF] motion-safe:transition-colors"
                        >
                            <FileText size={16} aria-hidden="true" />
                            {readerOpen ? "Close Reader" : `Read ${pageCount}-Page PDF`}
                        </button>
                    </div>
                </div>

                {/* Reader Toolbar & Canvas */}
                {readerOpen ? (
                    <div ref={panel} className="overflow-y-auto bg-white text-[#1A2B6B] fullscreen:h-screen">
                        {fullscreen && error && <button type="button" className={control} onClick={() => void document.exitFullscreen()}>Exit fullscreen</button>}
                        {!loading && !error && pdfDocRef.current && <>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 sm:px-4 py-2.5">
                            {/* Pagination */}
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={goPrev}
                                    disabled={currentPage <= 1 || loading}
                                    aria-label="Previous page"
                                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] disabled:opacity-40 hover:border-[#4C6EF5] motion-safe:transition-colors"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <span aria-live="polite" className="px-2.5 font-mono text-[12px] font-bold text-[#1A2B6B] whitespace-nowrap">
                                    Page {currentPage} / {totalPages}
                                </span>
                                <button
                                    type="button"
                                    onClick={goNext}
                                    disabled={currentPage >= totalPages || loading}
                                    aria-label="Next page"
                                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] disabled:opacity-40 hover:border-[#4C6EF5] motion-safe:transition-colors"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>

                            {/* Zoom */}
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setZoom((z) => Math.max(0.75, z - 0.25))}
                                    disabled={zoom <= 0.75} aria-label="Zoom out"
                                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] hover:border-[#4C6EF5] motion-safe:transition-colors"
                                >
                                    <ZoomOut size={15} />
                                </button>
                                <button type="button" className={control} onClick={() => setZoom(1)} aria-label={`Zoom ${zoom * 100}%, reset to fit width`}>
                                    {zoom * 100}% · Fit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
                                    disabled={zoom >= 2.5} aria-label="Zoom in"
                                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] hover:border-[#4C6EF5] motion-safe:transition-colors"
                                >
                                    <ZoomIn size={15} />
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 p-3">
                            <button type="button" className={control} aria-pressed={bookmarks.includes(currentPage)} onClick={() => setBookmarks(old => toggleBookmark(old, currentPage))}>
                                {bookmarks.includes(currentPage) ? "Remove bookmark" : "Bookmark page"}
                            </button>
                            {bookmarks.length > 0 && (
                                <select className={control} aria-label="Jump to bookmark" value="" onChange={e => setCurrentPage(Number(e.target.value))}>
                                    <option value="" disabled>Bookmarks ({bookmarks.length})</option>
                                    {bookmarks.map(n => <option key={n} value={n}>Page {n}</option>)}
                                </select>
                            )}
                            <button type="button" className={control} aria-expanded={showPages} onClick={() => setShowPages(v => !v)}>Thumbnails</button>
                            {canExpand && <button type="button" className={control} onClick={async () => {
                                try {
                                    if (fullscreen) await document.exitFullscreen();
                                    else await panel.current?.requestFullscreen();
                                } catch {
                                    setCanExpand(false);
                                }
                            }}>{fullscreen ? "Exit fullscreen" : "Fullscreen"}</button>}
                            <div className="flex w-full items-center gap-2 text-xs">
                                <progress className="h-2 min-w-0 flex-1 accent-[#1A2B6B]" aria-label="Reading position" max={totalPages} value={currentPage} />
                                {Math.round(currentPage / totalPages * 100)}%
                            </div>
                            {temporary && <p role="status" className="text-xs">Page and bookmarks are available only until you leave.</p>}
                            {showPages && <div className="flex w-full justify-center gap-2">
                                {previews(currentPage, totalPages).map(n => (
                                    <button key={n} type="button" aria-label={`Go to page ${n}`} aria-current={n === currentPage ? "page" : undefined}
                                        className={`${control} w-20 py-1 aria-[current=page]:ring-2`} onClick={() => setCurrentPage(n)}>
                                        <Sem1PagePreview doc={pdfDocRef.current!} number={n} />
                                        {n}
                                    </button>
                                ))}
                            </div>}
                        </div>
                        </>}
                        {/* Canvas Stage — full edge-to-edge on Android, swipe left/right to turn pages */}
                        <div
                            ref={containerRef}
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                            className={`bg-[#EEF2F6] p-0 sm:p-5 overflow-x-auto flex flex-col min-h-[380px] justify-center select-none ${zoom > 1 ? "items-start touch-auto" : "items-center [touch-action:pan-y_pinch-zoom]"}`}
                        >
                            {loading && (
                                <div className="flex flex-col items-center gap-2 py-16 text-[#475569]">
                                    <Loader2 size={28} className="motion-safe:animate-spin text-[#4C6EF5]" aria-hidden="true" />
                                    <span className="font-sans text-[13px] font-semibold">Loading formatted PDF pages…</span>
                                </div>
                            )}
                            {error && (
                                <p role="alert" className="py-12 px-4 text-center font-sans text-[13px] text-[#B91C1C] max-w-md">
                                    {error}
                                </p>
                            )}
                            {!loading && !error && (
                                <canvas
                                    key={currentPage}
                                    ref={canvasRef}
                                    style={{ width: `${zoom * 100}%`, height: "auto" }}
                                    aria-label={`${code} Unit ${unitNum}, page ${currentPage} of ${totalPages}`}
                                    className="shrink-0 rounded-none sm:rounded-lg shadow-none sm:shadow-md bg-white max-w-none block"
                                />
                            )}
                        </div>

                        {/* Bottom Quick Pager */}
                        {!loading && !error && (
                            <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-3 sm:px-4 py-2.5">
                                <button
                                    type="button"
                                    onClick={goPrev}
                                    disabled={currentPage <= 1}
                                    className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-3 font-sans text-[12px] font-bold text-[#1A2B6B] disabled:opacity-40"
                                >
                                    <ChevronLeft size={14} /> Prev
                                </button>
                                <span className="font-sans text-[11.5px] sm:text-[12px] text-[#64748B] text-center">
                                    {zoom <= 1 && <span className="sm:hidden">Swipe to turn · </span>}
                                    {currentPage} of {totalPages}
                                </span>
                                <button
                                    type="button"
                                    onClick={goNext}
                                    disabled={currentPage >= totalPages}
                                    className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-3 font-sans text-[12px] font-bold text-[#1A2B6B] disabled:opacity-40"
                                >
                                    Next <ChevronRight size={14} />
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="p-4 sm:p-5 bg-[#F8FAFF]">
                        <p className="font-sans text-[13px] text-[#475569] leading-relaxed">
                            Open the built-in PharmaCode page viewer to inspect diagrams, colored tables, and exam layout right inside this page — no external redirects or outdated browser popups.
                        </p>
                        {toc.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {toc.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-md bg-white border border-[#E2E8F0] px-2.5 py-1 font-sans text-[11.5px] text-[#334155]"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Bottom Save-for-Offline + PharmaCode App Promo (after reading!) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-[18px] border border-[#E2E8F0] bg-white p-5 shadow-sm flex flex-col justify-between gap-4">
                    <div>
                        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4C6EF5] mb-1">
                            Offline Revision Copy
                        </div>
                        <h3 className="font-display text-[17px] font-black text-[#1A2B6B]">
                            Save {code} Unit {unitNum} PDF
                        </h3>
                        <p className="mt-1 font-sans text-[13px] text-[#475569] leading-relaxed">
                            Finished reading the notes above? Download a clean {pageCount}-page printable copy ({fileSize}) directly from PharmaCode for offline revision before exams.
                        </p>
                    </div>
                    <a
                        href={pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={`${code}-Unit-${unitNum}-${unitTitle.replace(/[^a-zA-Z0-9]+/g, "-")}.pdf`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1A2B6B] px-4 py-2.5 font-sans text-[13px] font-bold text-white hover:bg-[#243B8F] motion-safe:transition-colors"
                    >
                        <Download size={16} aria-hidden="true" />
                        Download PDF ({fileSize})
                    </a>
                </div>

                <div className="rounded-[18px] border border-[#C7D2FE] bg-gradient-to-br from-[#EEF2FF] to-[#F0FDF4] p-5 shadow-sm flex flex-col justify-between gap-4">
                    <div>
                        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#047857] mb-1">
                            Study Smarter on Mobile
                        </div>
                        <h3 className="font-display text-[17px] font-black text-[#1A2B6B]">
                            PharmaCode App + AI Tutor
                        </h3>
                        <p className="mt-1 font-sans text-[13px] text-[#334155] leading-relaxed">
                            Get offline study access, upcoming semester notes, and instant doubt explanations with PharmaHelper AI in our Android app.
                        </p>
                    </div>
                    <a
                        href={playStoreUrl("sem1_pdf")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#4C6EF5] bg-white px-4 py-2.5 font-sans text-[13px] font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] motion-safe:transition-colors"
                    >
                        <Smartphone size={16} aria-hidden="true" />
                        Open PharmaCode on Google Play
                    </a>
                </div>
            </div>
        </div>
    );
}

interface RevisionChecklistProps {
    storageKey: string;
    items: string[];
}

export function Sem1RevisionChecklist({ storageKey, items }: RevisionChecklistProps) {
    const [checked, setChecked] = useState<Record<number, boolean>>({});

    if (!items.length) return null;

    const doneCount = Object.values(checked).filter(Boolean).length;
    const pct = Math.round((doneCount / items.length) * 100);

    const toggle = (idx: number) => {
        setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
    };

    return (
        <div
            data-checklist-key={storageKey}
            className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFF] p-4 sm:p-5"
        >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                    <h3 className="font-display text-[15px] sm:text-[16px] font-extrabold text-[#1A2B6B]">
                        Self-Check Revision Tracker
                    </h3>
                    <p className="font-sans text-[12px] text-[#64748B]">
                        Tick off each 2-mark exam question as you revise it.
                    </p>
                </div>
                <span className="rounded-full bg-[#EEF2FF] px-3 py-1 font-mono text-[11.5px] font-bold text-[#1A2B6B]">
                    {doneCount}/{items.length} Done ({pct}%)
                </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden mb-3.5">
                <div
                    className="h-full bg-[#10B981] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                />
            </div>

            <ul className="space-y-2">
                {items.map((q, i) => {
                    const isDone = !!checked[i];
                    return (
                        <li key={i}>
                            <button
                                type="button"
                                onClick={() => toggle(i)}
                                aria-pressed={isDone}
                                className={`w-full min-h-[44px] flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left motion-safe:transition-colors ${
                                    isDone
                                        ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]"
                                        : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#93C5FD]"
                                }`}
                            >
                                {isDone ? (
                                    <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[#10B981]" aria-hidden="true" />
                                ) : (
                                    <Circle size={17} className="shrink-0 mt-0.5 text-[#94A3B8]" aria-hidden="true" />
                                )}
                                <span className={`font-sans text-[13px] leading-snug ${isDone ? "line-through opacity-80" : ""}`}>
                                    {q}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
