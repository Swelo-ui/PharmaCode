'use client';

import { useState } from 'react';

const TITRATION_STAGES = [
  { color: '#E0F2FE', glow: 'rgba(147,197,253,0.35)', label: 'Tap flask → 1 drop' },
  { color: '#FCE7F3', glow: 'rgba(249,168,212,0.35)', label: 'Halka pink… almost!' },
  { color: '#F472B6', glow: 'rgba(244,114,182,0.45)', label: 'Endpoint aa gaya bhai! 🧪' },
  { color: '#DB2777', glow: 'rgba(219,39,119,0.50)', label: 'Oops! Ek drop zyada 😂' },
] as const;

export function FooterBeaker() {
  const [stage, setStage] = useState(0);
  const [shaking, setShaking] = useState(false);

  const current = TITRATION_STAGES[stage];

  function handleAddDrop() {
    setStage((prev) => (prev + 1) % TITRATION_STAGES.length);
    setShaking(false);
    window.requestAnimationFrame(() => {
      setShaking(true);
      window.setTimeout(() => setShaking(false), 380);
    });
  }

  return (
    <button
      type="button"
      onClick={handleAddDrop}
      data-footer-beaker="true"
      data-titration-stage={stage}
      aria-label={`Interactive titration flask: ${current.label}. Click to add one drop.`}
      className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-left transition-colors hover:border-[#93C5FD]/45 hover:bg-white/10 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className={`h-7 w-7 shrink-0 overflow-visible ${shaking ? 'beaker-shake' : ''}`}
      >
        <defs>
          <clipPath id="footer-flask-clip">
            <path d="M14 5h8v8.5l8.5 15.2a3.2 3.2 0 0 1-2.8 4.8H8.3a3.2 3.2 0 0 1-2.8-4.8L14 13.5V5z" />
          </clipPath>
        </defs>
        {/* Flask glow */}
        <circle cx="18" cy="24" r="10" fill={current.glow} />
        {/* Liquid inside */}
        <g clipPath="url(#footer-flask-clip)">
          <rect
            x="4"
            y={stage === 0 ? 22 : stage === 1 ? 20.5 : stage === 2 ? 19 : 17.5}
            width="28"
            height="18"
            fill={current.color}
            style={{ transition: 'fill 320ms ease, y 320ms ease' }}
          />
          {stage > 0 && (
            <>
              <circle cx="14" cy="26" r="1.3" fill="white" opacity="0.85" className="beaker-bubble" />
              <circle cx="21" cy="24" r="1.6" fill="white" opacity="0.75" className="beaker-bubble-delay" />
            </>
          )}
        </g>
        {/* Glass outline */}
        <path
          d="M14 5h8v8.5l8.5 15.2a3.2 3.2 0 0 1-2.8 4.8H8.3a3.2 3.2 0 0 1-2.8-4.8L14 13.5V5z"
          fill="none"
          stroke="#DBEAFE"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Rim */}
        <line x1="12" y1="5" x2="24" y2="5" stroke="#DBEAFE" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="font-sans text-[11.5px] font-bold leading-tight text-[#DBEAFE] group-hover:text-white">
        {current.label}
      </span>
    </button>
  );
}
