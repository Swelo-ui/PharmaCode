'use client';

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';

const STUDENT_QUOTES = [
  'Arre bhai, GPAT to de lene de! 😅',
  'Ek drop zyada… aur poori zindagi dark pink! 🧪',
  'Viva se pehle sirf Bhagwan aur Unit-1 bacha hai! 🙏',
  'Chhod de bhai, PharmaCode pe notes padhne de! 📚',
  'Kal se pakka padhunga — Day 47! 🔥',
  'Side effects of B.Pharm: chai + HPLC dreams ☕',
  'Molarity galat nikli, confidence phir bhi 100%! 💯',
  'Ruk mat future pharmacist — ek unit aur! 🚀',
  'Practical file complete hona hi asli superpower hai! 🦸',
  'Paracetamol 500mg bhi is syllabus ka dard nahi mita sakti! 😂',
  'Aaj ka backlog kal ka topper moment banega! 💪',
  'Sar ne bola "very easy chapter"… 92 pages ka tha! 😭',
  'GPAT crack karna hai, hawa me latakna nahi! 🎯',
  'Benzene ring ki tarah focus stable rakh bhai! ⬡',
  'Shelf-life kam ho rahi hai, padhai start kar de! ⏳',
  'Lab coat pehen ke scientist wali feel alag hi hai! 🥼',
  'Ek revision aur — exam hall me smile pakki! ✨',
  'Pharmacognosy ke biological sources yaad hue kya? 🌿',
  'No distraction, only absorption & distribution! 💊',
  'Uth ja champion, PharmaCode tera saath dega! 💙',
] as const;

type StudentState = 'idle' | 'dragging' | 'hopping' | 'falling';

interface InteractiveStudentProps {
  running: boolean;
  percent: number;
}

const MAX_LIFT_UP = -135;
const MAX_PULL_DOWN = 0;
const MAX_DRAG_X = 88;
const TAP_THRESHOLD_PX = 8;

export function InteractiveStudent({ running, percent }: InteractiveStudentProps) {
  const [state, setState] = useState<StudentState>('idle');
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [quote, setQuote] = useState<string | null>(null);
  const [showCloud, setShowCloud] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const lastQuoteIndexRef = useRef<number>(-1);
  const fallTimerRef = useRef<number | undefined>(undefined);
  const hopTimerRef = useRef<number | undefined>(undefined);
  const cloudTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(fallTimerRef.current);
      window.clearTimeout(hopTimerRef.current);
      window.clearTimeout(cloudTimerRef.current);
    };
  }, []);

  function pickQuote(): string {
    let next = Math.floor(Math.random() * STUDENT_QUOTES.length);
    if (next === lastQuoteIndexRef.current && STUDENT_QUOTES.length > 1) {
      next = (next + 1) % STUDENT_QUOTES.length;
    }
    lastQuoteIndexRef.current = next;
    return STUDENT_QUOTES[next];
  }

  function triggerCloud(text?: string) {
    window.clearTimeout(cloudTimerRef.current);
    setQuote(text ?? pickQuote());
    setShowCloud(true);
    cloudTimerRef.current = window.setTimeout(() => {
      setShowCloud(false);
    }, 3800);
  }

  function dropBackToBar() {
    window.clearTimeout(fallTimerRef.current);
    setState('falling');
    setOffset({ x: 0, y: 0 });
    fallTimerRef.current = window.setTimeout(() => {
      setState('idle');
    }, 520);
  }

  function triggerHop() {
    window.clearTimeout(hopTimerRef.current);
    window.clearTimeout(fallTimerRef.current);
    triggerCloud();
    setState('hopping');
    setOffset({ x: 0, y: -68 });
    hopTimerRef.current = window.setTimeout(() => {
      dropBackToBar();
    }, 320);
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    window.clearTimeout(hopTimerRef.current);
    window.clearTimeout(fallTimerRef.current);

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setState('dragging');
    triggerCloud();
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLButtonElement>) {
    const start = dragStartRef.current;
    if (!start) return;
    const rawX = e.clientX - start.x;
    const rawY = e.clientY - start.y;
    if (Math.hypot(rawX, rawY) > TAP_THRESHOLD_PX) {
      start.moved = true;
    }
    const clampedX = Math.max(-MAX_DRAG_X, Math.min(MAX_DRAG_X, rawX));
    const clampedY = Math.max(MAX_LIFT_UP, Math.min(MAX_PULL_DOWN, rawY));
    setOffset({ x: clampedX, y: clampedY });
  }

  function handlePointerEnd(e: ReactPointerEvent<HTMLButtonElement>) {
    const start = dragStartRef.current;
    if (!start) return;
    dragStartRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }

    if (!start.moved) {
      // Simple tap / click -> playful hop up & drop back down
      setState('hopping');
      setOffset({ x: 0, y: -68 });
      hopTimerRef.current = window.setTimeout(() => {
        dropBackToBar();
      }, 300);
      return;
    }

    dropBackToBar();
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerHop();
    }
  }

  const isAirborne = state === 'dragging' || state === 'hopping';
  const tilt = state === 'dragging' ? Math.max(-18, Math.min(18, offset.x * 0.28)) : state === 'hopping' ? -8 : 0;

  // Responsive edge-safe cloud alignment (never clips off left or right edges on Android/PC)
  const alignClass =
    percent < 28
      ? 'left-0'
      : percent > 72
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  const dotsAlignClass =
    percent < 28
      ? 'left-5'
      : percent > 72
        ? 'right-5'
        : 'left-1/2 -translate-x-1/2';

  const transitionClass =
    state === 'dragging'
      ? 'transition-none'
      : state === 'hopping'
        ? 'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
        : state === 'falling'
          ? 'transition-transform duration-500 ease-[cubic-bezier(0.34,1.5,0.64,1)] motion-reduce:transition-none'
          : 'transition-transform duration-200 ease-out motion-reduce:transition-none';

  return (
    <div className="relative flex flex-col items-center">
      {/* Cloud Speech Bubble */}
      <div
        aria-live="polite"
        className={`pointer-events-none absolute bottom-full mb-2 z-50 ${alignClass} transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          showCloud && quote
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-90 translate-y-2'
        }`}
        style={{
          marginBottom: `${Math.max(8, Math.abs(offset.y) + 8)}px`,
        }}
      >
        <div className="relative w-max max-w-[min(240px,78vw)] rounded-[20px] border border-[#C7D7FE] bg-white px-3.5 py-2 text-center font-sans text-[11.5px] sm:text-[12px] font-bold leading-snug text-[#0F1D5C] shadow-[0_10px_28px_rgba(15,29,92,0.18)]">
          {/* Cloud puffs for playful thought-cloud feel */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 left-4 h-3 w-3 rounded-full border-t border-l border-[#C7D7FE] bg-white"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-8 h-3.5 w-3.5 rounded-full border-t border-[#C7D7FE] bg-white"
          />
          <span className="relative z-10">{quote}</span>
        </div>
        {/* Thought cloud trailing dots */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-2 flex flex-col items-center gap-[2px] ${dotsAlignClass}`}
        >
          <span className="h-2 w-2 rounded-full border border-[#C7D7FE] bg-white shadow-xs" />
          <span className="h-1.5 w-1.5 rounded-full border border-[#C7D7FE] bg-white" />
        </div>
      </div>

      {/* Draggable / Tappable Student Mascot (44x44px hit target) */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onKeyDown={handleKeyDown}
        aria-label="Lift or tap the PharmaCode student mascot for a funny motivational quote"
        title="Pick me up or tap me!"
        style={{
          touchAction: 'none',
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${tilt}deg)`,
        }}
        className={`relative -mt-2 flex h-11 w-11 items-end justify-center bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4C6EF5] rounded-full select-none ${
          state === 'dragging' ? 'cursor-grabbing z-50' : 'cursor-grab'
        } ${transitionClass}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 36 36"
          className={`h-7 w-7 shrink-0 overflow-visible drop-shadow-xs ${
            isAirborne ? 'student-airborne' : state === 'falling' ? 'student-landed' : running ? 'student-running' : ''
          }`}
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
            <circle cx="21.4" cy="7.8" r={isAirborne ? '1.1' : '0.85'} fill="#1A2B6B" />
            {isAirborne ? (
              <circle cx="21" cy="9.9" r="1.05" fill="#1A2B6B" />
            ) : (
              <path d="M20.3 9.7c.9.5 1.7.4 2.3-.1" fill="none" stroke="#1A2B6B" strokeWidth="1.1" strokeLinecap="round" />
            )}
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
      </button>
    </div>
  );
}
