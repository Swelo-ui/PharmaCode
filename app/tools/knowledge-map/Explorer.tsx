'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Graph } from './map';
import { readProgress } from './progress';

const storageKey = 'pharmacode:knowledge-map:v1';
const action = 'inline-flex min-h-[44px] items-center rounded-lg px-3 font-bold underline underline-offset-4 hover:bg-blue-50';
const branch = 'relative before:absolute before:top-6 before:-left-4 before:w-4 before:border-t-2 before:border-blue-200';

export default function Explorer({ graph }: { graph: Graph }) {
  const [selected, select] = useState(graph[0].num);
  const [done, setDone] = useState<string[]>([]);
  const [storage, setStorage] = useState<'loading' | 'local' | 'temporary'>('loading');
  const semester = graph.find(s => s.num === selected) ?? graph[0];
  const units = semester.subjects.flatMap(s => s.units);
  const reviewed = units.filter(u => done.includes(u.id)).length;

  useEffect(() => {
    try {
      setDone(readProgress(localStorage.getItem(storageKey), graph));
      setStorage('local');
    } catch {
      setStorage('temporary');
    }
  }, [graph]);

  function toggle(id: string) {
    const next = done.includes(id) ? done.filter(key => key !== id) : [...done, id];
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorage('local');
    } catch {
      setStorage('temporary');
    }
  }

  return (
    <section aria-label="Syllabus explorer" className="mt-6 rounded-2xl bg-[#F0F4FF] p-3 sm:p-6">
      <div role="group" aria-label="Filter by semester" className="grid grid-cols-4 gap-2 md:grid-cols-8">
        {graph.map(s => (
          <button key={s.num} type="button" aria-label={`Semester ${s.num}`} aria-pressed={selected === s.num}
            onClick={() => select(s.num)} className="min-h-[44px] rounded-xl bg-white text-sm font-bold hover:ring-2 aria-pressed:bg-[#1A2B6B] aria-pressed:text-white">
            Sem {s.num}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl border-l-8 bg-white p-4" style={{ borderColor: semester.color }}>
        <h2 aria-live="polite" className="font-display text-xl font-bold">Semester {selected} · {reviewed} of {units.length} units reviewed</h2>
        {units.length > 0 && <progress aria-label="Semester review progress" className="mt-2 h-2 w-full accent-[#4C6EF5]" value={reviewed} max={units.length} />}
        <p role="status" className="text-sm">{storage === 'temporary' ? 'Storage unavailable. Changes last only until you leave this page.' : 'Review marks are saved only in this browser.'}</p>
      </div>
      <ul key={selected} className="ml-2 space-y-3 border-l-2 border-blue-200 pl-4 pt-4 sm:ml-6">
        {semester.subjects.map(subject => (
          <li key={subject.code} className={branch}>
            <details className="rounded-xl bg-white">
              <summary className="min-h-[44px] cursor-pointer rounded-xl p-4 font-bold hover:underline">
                <span className="mr-2 font-mono text-sm">{subject.code}</span>{subject.name}
                {subject.units.length > 0 && <span className="ml-2 inline-block text-sm font-normal">{subject.units.filter(u => done.includes(u.id)).length}/{subject.units.length} reviewed</span>}
              </summary>
              <div className="flex flex-wrap gap-2 px-2 pb-2">
                <Link prefetch={false} className={action} href={subject.href}>Subject syllabus</Link>
                {subject.quiz && <Link prefetch={false} className={action} href={subject.quiz}>Take subject quiz</Link>}
              </div>
              {subject.units.length > 0 && <ul className="ml-4 space-y-2 border-l-2 border-blue-200 pb-4 pl-4 pr-2 sm:ml-8">
                {subject.units.map(unit => (
                  <li key={unit.id} className={`${branch} flex flex-wrap items-center gap-2 rounded-lg bg-slate-50 px-2`}>
                    <label className="flex min-h-[44px] min-w-0 flex-[1_1_18rem] cursor-pointer items-center gap-2 py-2">
                      <input className="h-5 w-5 shrink-0 accent-[#1A2B6B]" type="checkbox" disabled={storage === 'loading'} checked={done.includes(unit.id)} onChange={() => toggle(unit.id)} />
                      <span className="break-words"><span className="sr-only">Reviewed: </span><strong>Unit {unit.num}</strong> · {unit.title}</span>
                    </label>
                    {unit.notes && <Link prefetch={false} href={unit.notes} className={action}>Notes<span className="sr-only"> for {subject.code} unit {unit.num}</span></Link>}
                  </li>
                ))}
              </ul>}
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
