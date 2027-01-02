'use client';

import { useId, useState } from 'react';
import styles from './FooterBeaker.module.css';

const stages = [
  { title: 'Try titration', hint: 'Tap to add a drop', tint: '#96e4ff' },
  { title: 'Almost there…', hint: 'Add one more drop', tint: '#ecdafa' },
  { title: 'Endpoint reached!', hint: 'Add another drop', tint: '#ffbedf' },
  { title: 'One drop too far!', hint: 'Tap to reset', tint: '#f04b9b' },
];

export function nextTitrationStage(stage: number) {
  return (stage + 1) % stages.length;
}

const vessel = 'M35 24v17L13 78Q6 92 23 94Q46 97 69 94Q86 92 79 78L57 41V24Z';

function Flask({ stage }: { stage: number }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg aria-hidden="true" className={styles.flask} viewBox="0 0 92 104">
      <defs>
        <clipPath id={`${id}-clip`}><path d={vessel} /></clipPath>
        <linearGradient id={`${id}-glass`}>
          <stop stopColor="#bceaff" stopOpacity=".8" />
          <stop offset=".21" stopColor="#a9dfff" stopOpacity=".32" />
          <stop offset=".48" stopColor="#85beff" stopOpacity=".06" />
          <stop offset=".8" stopColor="#5379da" stopOpacity=".38" />
          <stop offset="1" stopColor="#b0e7ff" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x2="0" y2="1">
          <stop stopColor="white" stopOpacity=".38" />
          <stop offset=".55" stopColor="#7540a3" stopOpacity=".04" />
          <stop offset="1" stopColor="#1a2b6b" stopOpacity=".45" />
        </linearGradient>
      </defs>
      <ellipse cx="46" cy="96" rx="36" ry="5" fill="#030b35" opacity=".48" />
      <path d={vessel} fill={paint('glass')} />
      <g clipPath={paint('clip')}>
        <g className={styles.solution} style={{ transform: `translateY(${68 - stage * 2}px)` }}>
          <path d="M8 -3Q46 5 84 -3V38H8Z" fill={stages[stage].tint} />
          <path d="M8 -3Q46 5 84 -3V30H8Z" fill={paint('shade')} />
          <ellipse cx="46" rx="24" ry="4" fill="white" fillOpacity=".35" stroke="white" strokeOpacity=".76" />
          {stage > 0 && <ellipse key={stage} className={styles.ripple} cx="46" rx="20" ry="3.5" fill="none" stroke="white" strokeWidth="2" />}
        </g>
        <path d="M40 29v13L20 77Q14 87 22 88" stroke="white" strokeWidth="4" opacity=".65" fill="none" strokeLinecap="round" />
        <path d="M52 29v13l21 36M28 90q18 3 36 0" stroke="white" strokeWidth="2" opacity=".46" fill="none" />
        <path d="M57 54h8m-6 6h10m-7 6h10m-8 6h12" stroke="#294587" strokeWidth="1.8" />
      </g>
      <path d={vessel} stroke="#c7eaff" strokeWidth="2" fill="none" />
      <rect x="31" y="19" width="30" height="8" rx="4" fill={paint('glass')} stroke="#edfbff" strokeWidth="2" />
      <ellipse cx="46" cy="20" rx="13" ry="2.5" fill="#314882" stroke="#deefff" />
      <g key={stage} className={stage ? styles.drop : undefined}>
        <path d="M46 1C44 5 41 8 41 11a5 5 0 0 0 10 0C51 8 48 5 46 1" fill="#82dcff" stroke="#d9f7ff" />
        <circle cx="44" cy="11" r="1.4" fill="white" />
      </g>
      {stage === 2 && <path className={styles.stars} fill="#ffe3a6" d="M15 28q1 10 9 11-8 1-9 11-1-10-9-11 8-1 9-11M76 12q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M84 46l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" />}
    </svg>
  );
}

export function FooterBeaker() {
  const [stage, setStage] = useState(0);
  const current = stages[stage];
  return (
    <button type="button" data-footer-beaker="true" data-titration-stage={stage}
      className={`${styles.control} font-sans`} onClick={() => setStage(nextTitrationStage)}>
      <Flask stage={stage} />
      <span aria-live="polite" aria-atomic="true">
        <strong className="font-display">{current.title}</strong>
        <span className={styles.hint}>{current.hint}</span>
      </span>
    </button>
  );
}
