'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { anchor, minutes, progress, readingRoute } from './reading';

export default function ReadingTools() {
  const path = usePathname();
  return path && readingRoute(path) ? <Reader key={path} /> : null;
}

function Reader() {
  const [sections, setSections] = useState<{ id: string; title: string }[]>([]);
  const [time, setTime] = useState(0);
  const [percent, setPercent] = useState(0);
  const [active, setActive] = useState('');
  const [message, setMessage] = useState('');
  const menu = useRef<HTMLDetailsElement>(null);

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
      node.style.scrollMarginTop = '136px';
      return { node, original, margin, title, id: node.id };
    });
    setSections(targets.map(({ title, id }) => ({ title, id })));
    setTime(minutes((article as HTMLElement).innerText));
    const initial = targets.find(({ id }) => `#${encodeURIComponent(id)}` === location.hash);
    initial?.node.scrollIntoView({ behavior: 'instant' });

    let frame = 0;
    function measure() {
      frame = 0;
      const rect = article.getBoundingClientRect();
      const value = progress(rect.top - 120, rect.height, window.innerHeight - 120);
      let current = '';
      for (const { node, id } of targets) {
        if (node.getBoundingClientRect().top > 144) break;
        current = id;
      }
      setActive(current);
      setPercent(value);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(main);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      for (const { node, original, margin } of targets) {
        if (!original) node.removeAttribute('id');
        node.style.scrollMarginTop = margin;
      }
    };
  }, []);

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

  return <div className="h-[52px] print:hidden">
    {sections.length > 0 && <div className="fixed inset-x-0 top-[68px] z-30 bg-white text-[#1A2B6B] shadow-sm">
      <div className="relative mx-auto flex h-12 max-w-5xl items-center justify-between gap-2 px-3 text-sm font-bold">
        <details ref={menu} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }} onKeyDown={event => {
          if (event.key === 'Escape') {
            event.currentTarget.open = false;
            event.currentTarget.querySelector('summary')?.focus();
          }
        }}>
          <summary className="cursor-pointer py-3">Contents</summary>
          <nav aria-label="On this page" className="absolute inset-x-2 top-full max-h-[60dvh] overflow-y-auto overscroll-contain rounded-b-xl bg-white p-3 shadow-lg sm:max-w-md">
            {sections.map(({ id, title }) => <div key={id} className="mb-2 flex items-center gap-2">
              <a href={`#${encodeURIComponent(id)}`} aria-current={active === id ? 'location' : undefined}
                className="min-w-0 flex-1 rounded-lg p-3 [overflow-wrap:anywhere] hover:underline aria-[current=location]:bg-[#F0F4FF]"
                onClick={() => { if (menu.current) menu.current.open = false; }}>{title}</a>
              <button type="button" className="min-h-11 min-w-11 underline" aria-label={`Share section: ${title}`} onClick={() => share(id)}>Share</button>
            </div>)}
          </nav>
        </details>
        <span>{Math.ceil(time * (100 - percent) / 100)} min<span className="hidden sm:inline"> left</span></span>
        <span className="tabular-nums">{percent}%</span>
        <button type="button" className="min-h-11 min-w-11 underline" onClick={() => share('')}>Share</button>
        <span role="status" className="sr-only">{message}</span>
      </div>
      <div role="progressbar" aria-label="Reading progress" aria-valuenow={percent} className="relative h-1 bg-[#F0F4FF]">
        <div className="relative h-full bg-[#4C6EF5] motion-safe:transition-[width]" style={{ width: `${percent}%` }} />
          <svg aria-hidden="true" viewBox="0 0 30 18" style={{ left: `clamp(0px, calc(${percent}% - 10px), 100% - 20px)` }} className="absolute bottom-0 h-3 w-5 fill-white stroke-[#1A2B6B] stroke-2">
            <path d="M4 13 15 5 26 13" fill="none"/><circle cx="4" cy="13" r="3"/><circle cx="15" cy="5" r="4"/><circle cx="26" cy="13" r="3"/>
          </svg>
      </div>
    </div>}
  </div>;
}
