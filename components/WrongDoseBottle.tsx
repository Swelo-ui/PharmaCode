'use client';

import { useId, useState } from 'react';
import { Vibrate } from 'lucide-react';
import styles from './WrongDose.module.css';

const quotes = [
  'Oops! Ye dose galat ho gayi (404) 😅',
  'Expired link! Fresh syllabus ready hai 💊',
  'Radhe Radhe! Sahi page dhundh dete hain 🌸',
  'Bottle hila di, par page ab bhi lab mein hai 🧪',
];

const finishes = {
  glass: ['#88b1ee', '#eafaff', '#badcff', '#f2fbff', '#d2ebff', '#94b5ef', '#dfedff'],
  cap: ['#162870', '#3e5be0', '#799cff', '#486af0', '#2542bd', '#122474'],
  paper: ['#93acf0', '#ecf4ff', '#fff', '#fff', '#e8f1ff', '#aac0f9'],
  cobalt: ['#87aeff', '#4c6ef5', '#283cb4'],
  coral: ['#ffa6a6', '#ff5977', '#c12355'],
  mint: ['#91f7e6', '#19c9b2', '#047e90'],
  pearl: ['#fff', '#f7fbff', '#a7bde8'],
};

const capsules = [
  [109, 239, 38, 'cobalt'], [160, 232, -24, 'coral'], [201, 238, 51, 'mint'],
  [108, 271, 17, 'mint'], [158, 272, -17, 'cobalt'], [202, 266, -36, 'coral'],
  [121, 150, -38, 'coral'], [186, 144, 28, 'cobalt'],
] as const;

export function WrongDoseBottle() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  const [shakes, setShakes] = useState(0);

  return (
    <div className={styles.stage}>
      <button type="button" data-wrong-dose-bottle="true" aria-label="Shake the 404 medicine bottle"
        className={styles.trigger} onClick={() => setShakes(count => count + 1)}>
        <svg aria-hidden="true" viewBox="0 0 320 342" className={styles.art}>
          <defs>
            {Object.entries(finishes).map(([name, colors]) => (
              <linearGradient key={name} id={`${id}-${name}`} x2={colors.length === 3 ? '0%' : '100%'} y2={colors.length === 3 ? '100%' : '0%'}>
                {colors.map((color, index) => <stop key={index} offset={index / (colors.length - 1)} stopColor={color} />)}
              </linearGradient>
            ))}
            <radialGradient id={`${id}-aura`}>
              <stop stopColor="#dbeafe" stopOpacity=".85" /><stop offset=".65" stopColor="#eff6ff" stopOpacity=".35" /><stop offset="1" stopColor="#eff6ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${id}-shadow`}>
              <stop stopColor="#193578" stopOpacity=".35" /><stop offset="1" stopColor="#2448b4" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${id}-inside`}><rect x="79" y="112" width="162" height="178" rx="26" /></clipPath>
          </defs>
          <ellipse cx="160" cy="180" rx="152" ry="152" fill={paint('aura')} />
          <ellipse cx="163" cy="307" rx="117" ry="20" fill={paint('shadow')} />
          <g transform="rotate(-9 160 178)">
            {/* Restart both animations on each press without moving focus or scheduling timers. */}
            <g key={shakes} className={shakes ? styles.shake : undefined}>
              <path d="M106 68H214V85C214 97 250 95 250 132V266Q250 303 217 303H103Q70 303 70 266V132C70 95 106 97 106 85Z"
                fill={paint('glass')} stroke="#86abeb" strokeWidth="2" />
              <ellipse cx="160" cy="282" rx="77" ry="14" fill="#5578cf" opacity=".36" />
              <g clipPath={paint('inside')}>
                {capsules.map(([x, y, angle, color], index) => (
                  <g key={index} transform={`translate(${x} ${y})`}>
                    <g className={shakes ? styles.bounce : undefined} style={{ animationDelay: `${index * 22}ms` }}>
                      <g transform={`rotate(${angle})`}>
                        <rect x="-27" y="-12" width="54" height="24" rx="12" fill={paint('pearl')} stroke="#688acb" />
                        <path d="M1 -12H-15A12 12 0 0 0 -15 12H1Z" fill={paint(color)} />
                        <path d="M1 -11Q4 0 1 11" fill="none" stroke="#253b87" opacity=".3" />
                        <path d="M-20 -5Q-18 -8 -13 -8H16" stroke="white" strokeWidth="3" strokeLinecap="round" opacity=".56" fill="none" />
                      </g>
                    </g>
                  </g>
                ))}
              </g>
              <path d="M81 256V131Q81 113 102 105" fill="none" stroke="white" opacity=".78" strokeWidth="8" strokeLinecap="round" />
              <path d="M242 133V267Q242 295 213 295H110" fill="none" stroke="white" opacity=".65" strokeWidth="4" />
              <path d="M70 141Q160 156 250 141V226Q160 246 70 226Z" fill={paint('paper')} />
              <path d="M70 145Q160 160 250 145M70 222Q160 242 250 222" stroke={paint('cap')} strokeWidth="8" fill="none" />
              <g textAnchor="middle" fill="#1a2b6b" className="font-display" fontWeight="900">
                <text x="160" y="201" fontSize="54">404</text>
                <text x="160" y="218" fontSize="11" letterSpacing="2">WRONG DOSE</text>
              </g>
              <rect x="99" y="75" width="122" height="12" rx="6" fill={paint('glass')} stroke="#90b3ed" />
              <rect x="90" y="29" width="140" height="49" rx="10" fill={paint('cap')} />
              {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${97 + i * 6} 40v29`} stroke="white" strokeWidth="2.5" opacity=".24" strokeLinecap="round" />)}
              <ellipse cx="160" cy="33" rx="67" ry="7" fill="#779aff" />
              <ellipse cx="160" cy="32" rx="58" ry="4" fill="#a4bdff" />
            </g>
          </g>
        </svg>
        <span className={styles.hint}><Vibrate size={18} aria-hidden="true" /> Tap bottle to shake</span>
      </button>
      <p aria-live="polite" aria-atomic="true" className={`${styles.quote} text-center`}>{quotes[shakes % quotes.length]}</p>
    </div>
  );
}
