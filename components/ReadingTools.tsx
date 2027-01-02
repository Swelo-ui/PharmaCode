'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { List, Share2, Clock, Bookmark } from 'lucide-react';
import { anchor, minutes, progress, readingRoute } from './reading';
import { readingPath, progress as historyProgress, type Reading } from '@/lib/reading-history';
import { writeReadingHistory } from './ReadingHistory';

export default function ReadingTools() {
  const path = usePathname();
  return path && readingRoute(path) ? <Reader key={path} rawPath={path} /> : null;
}

function RunningStudent({ running }: { running: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      className={`h-7 w-7 shrink-0 overflow-visible drop-shadow-xs ${running ? 'student-running' : ''}`}
    >
      <g className="student-body">
        <rect x="7" y="13" width="8" height="10" rx="2.5" fill="#4C6EF5" stroke="#1A2B6B" strokeWidth="1.6" />
        <path d="M9 17h4" stroke="#93C5FD" strokeWidth="1.4" strokeLinecap="round" />
        <path
          className="student-leg-back"
          d="M17 22l-4 7l-3 1"
          fill="none"
          stroke="#1A2B6B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="student-arm-back"
          d="M17 15l-4 3l-2-2"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="14" y="12.5" width="7.5" height="10" rx="3" fill="#10B981" stroke="#1A2B6B" strokeWidth="1.6" />
        <path
          className="student-leg-front"
          d="M18 22l4 5l3 3"
          fill="none"
          stroke="#1A2B6B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="30" r="1.4" fill="#DC2626" className="student-leg-back" />
        <circle cx="25" cy="30" r="1.4" fill="#DC2626" className="student-leg-front" />
        <circle cx="19" cy="7.5" r="4.8" fill="#FDE68A" stroke="#1A2B6B" strokeWidth="1.6" />
        <path d="M14.5 7.2c.6-3.2 4.5-4.4 7.7-2.6c.7.4 1.3 1 1.6 1.8" fill="#1A2B6B" />
        <circle cx="21.4" cy="7.8" r="0.85" fill="#1A2B6B" />
        <path d="M20.3 9.7c.9.5 1.7.4 2.3-.1" fill="none" stroke="#1A2B6B" strokeWidth="1.1" strokeLinecap="round" />
        <path
          className="student-arm-front"
          d="M19 15.5l4.5 1.5l2-2.5"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function Reader({ rawPath }: { rawPath: string }) {
  const canonicalPath = readingPath(rawPath);
  const [sections, setSections] = useState<{ id: string; title: string }[]>([]);
  const [time, setTime] = useState(0);
  const [percent, setPercent] = useState(0);
  const [active, setActive] = useState('');
  const [message, setMessage] = useState('');
  const [scrolling, setScrolling] = useState(false);
  const [savedItem, setSavedItem] = useState<Reading | undefined>();
  const menu = useRef<HTMLDetailsElement>(null);
  const scrollTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;
    const article = Array.from(main.querySelectorAll('article')).find(node => node.querySelector('h2')) ?? main;
    const used = new Set(Array.from(document.querySelectorAll('[id]'), node => node.id));
    const headings = Array.from(article.querySelectorAll('h2')).filter(node =>
      node.textContent?.trim() && !node.closest('aside,nav,[hidden],dialog'));
    if (!headings.length) return;
    const targets = headings.map(heading => {
      const section = heading.closest<HTMLElement>('section[id]');
      const node = !heading.id && section?.id && section.querySelector('h2') === heading ? section : heading;
      const title = heading.textContent!.trim();
      const original = node.id;
      const margin = node.style.scrollMarginTop;
      if (!original) node.id = anchor(title, used);
      node.style.scrollMarginTop = '92px';
      return { node, original, margin, title, id: node.id };
    });
    setSections(targets.map(({ title, id }) => ({ title, id })));
    setTime(minutes((article as HTMLElement).innerText));

    // Silent local reading history & bookmark resume (no top bar gap!)
    if (canonicalPath) {
      const pageTitle = main.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim() || document.title;
      const current = writeReadingHistory({ path: canonicalPath, title: pageTitle })?.find(row => row.path === canonicalPath);
      setSavedItem(current);
      if (location.hash === '#reading-resume' && current && current.percent > 0) {
        const distance = main.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
        if (distance > 0) window.scrollTo({ top: distance * current.percent / 100, behavior: 'instant' });
      }
    }

    const initial = targets.find(({ id }) => `#${encodeURIComponent(id)}` === location.hash);
    initial?.node.scrollIntoView({ behavior: 'instant' });

    let frame = 0;
    let saveTimer: number | undefined;
    let pendingHistory: number | undefined;

    function flushHistory() {
      window.clearTimeout(saveTimer);
      saveTimer = undefined;
      if (!canonicalPath || pendingHistory === undefined) return;
      const rows = writeReadingHistory({ path: canonicalPath, percent: pendingHistory });
      pendingHistory = undefined;
      if (rows) setSavedItem(rows.find(row => row.path === canonicalPath));
    }

    function measure() {
      frame = 0;
      const rect = article.getBoundingClientRect();
      const value = progress(rect.top - 90, rect.height, window.innerHeight - 160);
      let current = '';
      for (const { node, id } of targets) {
        if (node.getBoundingClientRect().top > 120) break;
        current = id;
      }
      setActive(current);
      setPercent(value);

      if (canonicalPath) {
        const distance = main!.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
        pendingHistory = historyProgress(window.scrollY, distance);
        if (saveTimer === undefined) saveTimer = window.setTimeout(flushHistory, 350);
      }
    }
    function schedule() {
      setScrolling(true);
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(() => setScrolling(false), 260);
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(main);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pagehide', flushHistory);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pagehide', flushHistory);
      cancelAnimationFrame(frame);
      window.clearTimeout(scrollTimer.current);
      flushHistory();
      for (const { node, original, margin } of targets) {
        if (!original) node.removeAttribute('id');
        node.style.scrollMarginTop = margin;
      }
    };
  }, [canonicalPath]);

  function toggleBookmark() {
    if (!canonicalPath || !savedItem) return;
    const next = writeReadingHistory({ path: canonicalPath, saved: !savedItem.saved });
    if (next) {
      const updated = next.find(row => row.path === canonicalPath);
      setSavedItem(updated);
      setMessage(updated?.saved ? 'Bookmarked on this device' : 'Bookmark removed');
    }
  }

  async function share(id: string) {
    const url = location.origin + location.pathname + (id ? `#${encodeURIComponent(id)}` : '');
    setMessage('');
    try {
      if (navigator.share) return await navigator.share({ title: document.title, url });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Link copied');
    } catch {
      window.prompt('Copy this link', url);
    }
  }

  return (
    <div className="print:hidden">
      {sections.length > 0 && (
        <>
          <div className="h-[68px]" aria-hidden="true" />
          <div
            data-reading-dock="true"
            className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DDE6FF] bg-white/95 backdrop-blur-md text-[#1A2B6B] shadow-[0_-6px_24px_rgba(26,43,107,0.10)]"
          >
            <div
              role="progressbar"
              aria-label="Reading progress"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="relative h-1.5 w-full bg-[#EEF2FF]"
            >
              <div
                className="relative h-full bg-gradient-to-r from-[#4C6EF5] via-[#10B981] to-[#F43F5E] motion-safe:transition-[width] duration-150"
                style={{ width: `${percent}%` }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#4C6EF5] via-[#10B981] to-[#F43F5E] blur-[4px] opacity-70"
                />
              </div>
              <div
                className="pointer-events-none absolute -top-[24px] motion-safe:transition-[left] duration-150"
                style={{ left: `clamp(6px, calc(${percent}% - 14px), calc(100% - 34px))` }}
              >
                <RunningStudent running={scrolling} />
              </div>
            </div>

            <div className="relative mx-auto flex h-12 max-w-5xl items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-5 text-xs sm:text-sm font-bold">
              <details
                ref={menu}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
                }}
                onKeyDown={event => {
                  if (event.key === 'Escape') {
                    event.currentTarget.open = false;
                    event.currentTarget.querySelector('summary')?.focus();
                  }
                }}
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 rounded-lg px-2 hover:bg-[#F0F4FF]">
                  <List size={16} className="text-[#4C6EF5]" aria-hidden="true" />
                  <span>Contents</span>
                </summary>
                <nav
                  aria-label="On this page"
                  className="absolute inset-x-2 bottom-full mb-2 max-h-[60dvh] overflow-y-auto overscroll-contain rounded-2xl border border-[#DDE6FF] bg-white p-3 shadow-2xl sm:left-4 sm:right-auto sm:w-[360px]"
                >
                  <p className="mb-2 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7FA3]">
                    On This Page
                  </p>
                  {sections.map(({ id, title }) => (
                    <div key={id} className="mb-1 flex items-center gap-1.5">
                      <a
                        href={`#${encodeURIComponent(id)}`}
                        aria-current={active === id ? 'location' : undefined}
                        className="min-w-0 flex-1 rounded-lg px-3 py-2.5 text-[13px] leading-snug [overflow-wrap:anywhere] hover:bg-[#F8FAFF] aria-[current=location]:bg-[#EEF2FF] aria-[current=location]:text-[#1A2B6B]"
                        onClick={() => {
                          if (menu.current) menu.current.open = false;
                        }}
                      >
                        {title}
                      </a>
                      <button
                        type="button"
                        className="grid min-h-[40px] min-w-[40px] shrink-0 place-items-center rounded-lg text-[#4C6EF5] hover:bg-[#EEF2FF]"
                        aria-label={`Share section: ${title}`}
                        onClick={() => share(id)}
                      >
                        <Share2 size={15} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </nav>
              </details>

              <span className="inline-flex items-center gap-1 text-[#50658A] whitespace-nowrap">
                <Clock size={14} className="text-[#4C6EF5]" aria-hidden="true" />
                {Math.ceil(time * (100 - percent) / 100)} min<span className="hidden sm:inline"> left</span>
              </span>

              <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-mono text-[11.5px] sm:text-xs font-extrabold text-[#1A2B6B] tabular-nums">
                {percent}%
              </span>

              <div className="flex items-center gap-0.5">
                {canonicalPath && (
                  <button
                    type="button"
                    disabled={!savedItem}
                    aria-pressed={!!savedItem?.saved}
                    aria-label={savedItem?.saved ? 'Remove bookmark' : 'Bookmark this page'}
                    onClick={toggleBookmark}
                    className={`inline-flex min-h-[44px] min-w-[40px] items-center justify-center gap-1.5 rounded-lg px-2 transition-colors ${
                      savedItem?.saved
                        ? 'text-[#3B5BDB] bg-[#EEF2FF]'
                        : 'text-[#1A2B6B] hover:bg-[#F0F4FF]'
                    }`}
                  >
                    <Bookmark
                      size={15}
                      className={savedItem?.saved ? 'fill-[#3B5BDB] text-[#3B5BDB]' : 'text-[#4C6EF5]'}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">{savedItem?.saved ? 'Saved' : 'Save'}</span>
                  </button>
                )}

                <button
                  type="button"
                  aria-label="Share this page"
                  className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center gap-1.5 rounded-lg px-2 text-[#1A2B6B] hover:bg-[#F0F4FF]"
                  onClick={() => share('')}
                >
                  <Share2 size={15} className="text-[#4C6EF5]" aria-hidden="true" />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
              <span role="status" className="sr-only">{message}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
