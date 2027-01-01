"use client";

import { useState } from 'react';
import { elements, search } from './elements';
import styles from './table.module.css';

const categories = Array.from(new Set(elements.map(e => e.category)));
const colors = ['#e1ebff','#ede5ff','#ffe7c9','#ffdfed','#d0f5f3','#fff0bc','#ddf6db','#dceafa','#f8dbd6','#e7e5fc'];
type Atom = (typeof elements)[number];

function Profile({ atom }: { atom: Atom }) {
  return <article className={styles.profile}>
    <h3 className="font-display text-xl font-bold">{atom.name} ({atom.symbol})</h3>
    <p>Atomic number {atom.number} · {atom.category}</p>
    <p>Period {atom.period}{atom.group && ` · Group ${atom.group}`}</p>
    <svg viewBox="-100 -100 200 200" width="180" height="180" aria-hidden="true" className="mx-auto max-w-full">
      {atom.shells.map((count,i) => {
        const radius = 20 + i*12;
        return <g key={i}>
          <circle r={radius} stroke="#6B7FA3" fill="none" />
          {Array.from({length:count},(_,j) => {
            const angle = (j+i/3)*2*Math.PI/count;
            return <circle key={j} cx={radius*Math.cos(angle)} cy={radius*Math.sin(angle)} r="3" fill="#1A2B6B" />;
          })}
        </g>;
      })}
      <text textAnchor="middle" y="5" fontSize="14" fill="#1A2B6B">{atom.symbol}</text>
    </svg>
    <p>Electrons per shell{atom.number >= 103 && ' (predicted)'}</p>
    <strong className="font-mono">{atom.shells.join(' · ')}</strong>
  </article>;
}

export default function Explorer() {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('');
  const [selected,setSelected] = useState(elements[10]);
  const [pinned,setPinned] = useState<Atom | null>(null);
  const matches = search(query,category);
  const current = matches.includes(selected) ? selected : matches[0];
  const filtered = Boolean(query.trim() || category);
  return <section className={styles.explorer} aria-label="Element explorer">
    <div className={styles.controls}>
      <label>Find an element<input type="search" placeholder="Name, symbol or atomic number" value={query}
        onChange={event => { setQuery(event.target.value); setSelected(search(event.target.value,category)[0] ?? selected); }} /></label>
      <label>Category<span className="relative block"><select className="pc-select !pr-9" value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">All categories</option>
        {categories.map(c => <option key={c}>{c}</option>)}
      </select><svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2"/></svg></span></label>
      <button onClick={() => {setQuery('');setCategory('');setPinned(null);setSelected(elements[10]);}}>Reset</button>
    </div>
    <p role="status">{matches.length} of 118 elements. {current ? `Selected: ${current.name}.` : 'Try another search or reset the filters.'} {pinned && `Pinned: ${pinned.name}.`}</p>
    {current && <button type="button" className={styles.compareBtn} onClick={() => setPinned(pinned ? null : current)}>
      {pinned ? 'End comparison' : `Compare ${current.name} with another element`}
    </button>}
    {pinned && pinned === current && <p>Choose another element below or search by name.</p>}
    <div className={styles.profiles}>
      {pinned && <Profile atom={pinned} />}
      {current && current !== pinned && <Profile atom={current} />}
    </div>
    <div className={filtered ? styles.results : styles.grid}>
      {matches.map(atom => <button key={atom.number} aria-pressed={current === atom}
        aria-label={`${atom.number} ${atom.name}, ${atom.symbol}, ${atom.category}`}
        title={`${atom.name} · ${atom.category}`} onClick={() => setSelected(atom)}
        style={{backgroundColor:colors[categories.indexOf(atom.category)], ...(!filtered && {gridColumn:atom.column,gridRow:atom.row})}}>
        <small>{atom.number}</small><strong className="font-mono">{atom.symbol}</strong>
        {filtered && <span>{atom.name}</span>}
      </button>)}
    </div>
    <ul className="flex flex-wrap gap-3 text-sm">{categories.map((c,i) => <li key={c}>
      <span className="mr-1 inline-block h-3 w-3 rounded-sm" style={{background:colors[i]}} />{c}
    </li>)}</ul>
  </section>;
}
