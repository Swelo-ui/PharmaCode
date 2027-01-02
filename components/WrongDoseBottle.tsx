'use client';

import { useState } from 'react';

const BOTTLE_QUOTES = [
  'Oops! Ye dose galat ho gayi (404) 😅',
  'Expired link! Fresh syllabus neeche hai 💊',
  'Radhe Radhe! Sahi page dhundh dete hain 🌸',
  'Bottle hila di, par page ab bhi lab me hai 🧪',
] as const;

export function WrongDoseBottle() {
  const [shaking, setShaking] = useState(false);
  const [idx, setIdx] = useState(0);

  function shakeBottle() {
    setIdx((prev) => (prev + 1) % BOTTLE_QUOTES.length);
    setShaking(false);
    window.requestAnimationFrame(() => {
      setShaking(true);
      window.setTimeout(() => setShaking(false), 480);
    });
  }

  return (
    <div className="my-5 flex flex-col items-center">
      <button
        type="button"
        onClick={shakeBottle}
        data-wrong-dose-bottle="true"
        aria-label="Shake the 404 medicine bottle"
        className="group inline-flex flex-col items-center gap-2 rounded-2xl p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4C6EF5]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className={`h-28 w-28 sm:h-32 sm:w-32 overflow-visible drop-shadow-md transition-transform group-hover:scale-105 ${
            shaking ? 'bottle-shake' : ''
          }`}
        >
          {/* Floating popped capsule on shake */}
          <g transform={shaking ? 'translate(84, 16) rotate(28)' : 'translate(86, 26) rotate(12)'}>
            <rect x="-12" y="-6" width="12" height="12" rx="6" fill="#F43F5E" />
            <rect x="0" y="-6" width="12" height="12" rx="6" fill="#FFFFFF" stroke="#1A2B6B" strokeWidth="1.6" />
          </g>
          {/* Cap */}
          <rect x="38" y="16" width="44" height="16" rx="5" fill="#1A2B6B" />
          <line x1="46" y1="20" x2="46" y2="28" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <line x1="56" y1="20" x2="56" y2="28" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <line x1="66" y1="20" x2="66" y2="28" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <line x1="74" y1="20" x2="74" y2="28" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          {/* Neck */}
          <rect x="44" y="32" width="32" height="10" fill="#DBEAFE" stroke="#1A2B6B" strokeWidth="2.4" />
          {/* Body */}
          <rect x="28" y="42" width="64" height="62" rx="14" fill="#FFFFFF" stroke="#1A2B6B" strokeWidth="2.8" />
          {/* Label */}
          <rect x="34" y="54" width="52" height="36" rx="6" fill="#EEF2FF" stroke="#4C6EF5" strokeWidth="1.8" />
          <text
            x="60"
            y="72"
            textAnchor="middle"
            fill="#1A2B6B"
            fontFamily="monospace"
            fontSize="16"
            fontWeight="900"
          >
            404
          </text>
          <text
            x="60"
            y="83"
            textAnchor="middle"
            fill="#4C6EF5"
            fontFamily="sans-serif"
            fontSize="6.1"
            fontWeight="800"
            letterSpacing="0.2"
          >
            WRONG DOSE
          </text>
          {/* Decorative pills on bottom */}
          <circle cx="24" cy="96" r="5" fill="#10B981" opacity="0.85" />
          <ellipse cx="96" cy="98" rx="6" ry="4" fill="#F59E0B" opacity="0.85" />
        </svg>
        <span className="rounded-full border border-[#C7D7FE] bg-white px-3.5 py-1 font-sans text-[12px] font-bold text-[#1A2B6B] shadow-xs">
          {BOTTLE_QUOTES[idx]}
        </span>
        <span className="font-sans text-[11px] font-medium text-[#50658A]">
          Tap bottle to shake
        </span>
      </button>
    </div>
  );
}
