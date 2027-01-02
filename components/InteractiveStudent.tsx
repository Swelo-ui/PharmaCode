'use client';

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';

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

const PERCH_STORIES = [
  {
    land: 'Oye! Main iske upar kaise chadh gaya?! 😅',
    walk: 'Ab yaha se aage kya karu? 🤔',
    jump: 'Chalo neeche kood ke padhai shuru! 🚀',
  },
  {
    land: 'Are wah! VIP balcony mil gayi! 😎',
    walk: 'Wait… neeche to App button hai! 📲',
    jump: 'Wapas track pe — GPAT bula raha hai! 🏃',
  },
  {
    land: 'Whoa! Soft landing on PharmaCode! 🪂',
    walk: 'Upar se syllabus aur bhi bada lag raha hai! 😭',
    jump: 'Chalo bhaag ke Unit-1 khatam karte hain! 💪',
  },
  {
    land: 'Main chhat pe aa gaya bhai! 🥳',
    walk: 'Ab neeche kaise utru? Koyi ladder de do! 😂',
    jump: 'Jaa raha hoon… pakadna mat is baar! ⚡',
  },
] as const;

type StudentState = 'idle' | 'dragging' | 'hopping' | 'perched' | 'perch-walk' | 'perch-leap' | 'falling';

interface InteractiveStudentProps {
  running: boolean;
  percent: number;
}

const MAX_LIFT_UP = -160;
const MAX_PULL_DOWN = 0;
const MAX_DRAG_X = 96;
const TAP_THRESHOLD_PX = 8;

/**
 * Checks whether the visible app-install surface (Android sticky bar or PC pill)
 * sits right below or near the mascot button, returning the relative (dx, dy)
 * offset needed so the mascot's shoes land cleanly ON TOP of that surface.
 */
function findPerchTarget(btnEl: HTMLButtonElement): { dx: number; dy: number; walkX: number } | null {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>('[data-app-prompt-surface]')
  );
  const btnRect = btnEl.getBoundingClientRect();
  const btnCenterX = btnRect.left + btnRect.width / 2;

  // Measure relative to the mascot's rest (origin) position
  const restParent = btnEl.parentElement;
  if (!restParent) return null;
  const restRect = restParent.getBoundingClientRect();
  const restBottom = restRect.bottom;
  const restCenterX = restRect.left + restRect.width / 2;

  for (const el of candidates) {
    const aside = el.closest('aside');
    if (!aside || aside.getAttribute('aria-hidden') === 'true') continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;

    // Surface must be above the reading dock progress bar
    if (rect.top >= restBottom - 20) continue;

    // Horizontal overlap check with a small forgiving margin
    const marginX = 28;
    const overlapsHorizontally =
      btnCenterX >= rect.left - marginX && btnCenterX <= rect.right + marginX;
    if (!overlapsHorizontally) continue;

    // Clamp target X so shoes stand comfortably inside the surface bounds
    const pad = 20;
    const clampedX = Math.max(rect.left + pad, Math.min(rect.right - pad, btnCenterX));
    const dx = clampedX - restCenterX;
    // Align feet onto surface top (with ~3px overlap so feet look planted, not floating)
    const dy = rect.top - restBottom + 4;

    // Gentle walk direction toward the center of the surface
    const surfaceMidX = (rect.left + rect.right) / 2;
    const walkDir = clampedX < surfaceMidX ? 1 : -1;
    const walkStep = Math.min(22, Math.max(10, Math.abs(surfaceMidX - clampedX) * 0.45));
    const walkTargetX = Math.max(
      rect.left + pad - restCenterX,
      Math.min(rect.right - pad - restCenterX, dx + walkDir * walkStep)
    );

    return { dx, dy, walkX: walkTargetX };
  }
  return null;
}

export function InteractiveStudent({ running, percent }: InteractiveStudentProps) {
  const [state, setState] = useState<StudentState>('idle');
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [quote, setQuote] = useState<string | null>(null);
  const [showCloud, setShowCloud] = useState(false);

  const btnRef = useRef<HTMLButtonElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const lastQuoteIndexRef = useRef<number>(-1);
  const lastStoryIndexRef = useRef<number>(-1);
  const timersRef = useRef<number[]>([]);

  function clearAllTimers() {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }

  function schedule(fn: () => void, ms: number) {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }

  useEffect(() => () => clearAllTimers(), []);

  function pickQuote(): string {
    let next = Math.floor(Math.random() * STUDENT_QUOTES.length);
    if (next === lastQuoteIndexRef.current && STUDENT_QUOTES.length > 1) {
      next = (next + 1) % STUDENT_QUOTES.length;
    }
    lastQuoteIndexRef.current = next;
    return STUDENT_QUOTES[next];
  }

  function pickStory() {
    let next = Math.floor(Math.random() * PERCH_STORIES.length);
    if (next === lastStoryIndexRef.current && PERCH_STORIES.length > 1) {
      next = (next + 1) % PERCH_STORIES.length;
    }
    lastStoryIndexRef.current = next;
    return PERCH_STORIES[next];
  }

  function showCloudText(text: string, autoHideMs = 3800) {
    setQuote(text);
    setShowCloud(true);
    if (autoHideMs > 0) {
      schedule(() => setShowCloud(false), autoHideMs);
    }
  }

  function dropBackToBar() {
    setState('falling');
    setOffset({ x: 0, y: 0 });
    schedule(() => setState('idle'), 520);
  }

  function runPerchStory(target: { dx: number; dy: number; walkX: number }) {
    clearAllTimers();
    const story = pickStory();

    // 1. Land firmly on top of the app bar / pill
    setState('perched');
    setOffset({ x: target.dx, y: target.dy });
    showCloudText(story.land, 0);

    // 2. Shuffle / walk playfully across the top asking "ab yaha se aage kya karu?"
    schedule(() => {
      setState('perch-walk');
      setOffset({ x: target.walkX, y: target.dy });
      setQuote(story.walk);
    }, 1350);

    // 3. Little hop off the ledge before jumping down
    schedule(() => {
      setState('perch-leap');
      setOffset({ x: target.walkX * 0.65, y: target.dy - 24 });
      setQuote(story.jump);
    }, 3050);

    // 4. Drop back onto the progress bar & resume running position
    schedule(() => {
      dropBackToBar();
    }, 3380);

    // 5. Fade cloud smoothly shortly after landing
    schedule(() => {
      setShowCloud(false);
    }, 4600);
  }

  function triggerTapOrHop() {
    clearAllTimers();
    const btn = btnRef.current;
    const target = btn ? findPerchTarget(btn) : null;

    if (target) {
      // Hop smoothly straight up and land on top of the visible app bar / pill!
      setState('hopping');
      setOffset({ x: target.dx * 0.6, y: target.dy - 22 });
      showCloudText('Up we go! 🚀', 0);
      schedule(() => runPerchStory(target), 260);
      return;
    }

    // No visible bar/pill -> playful hop up and bounce back down
    showCloudText(pickQuote(), 3800);
    setState('hopping');
    setOffset({ x: 0, y: -68 });
    schedule(() => dropBackToBar(), 320);
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    clearAllTimers();

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setState('dragging');
    showCloudText(pickQuote(), 0);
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

    const btn = btnRef.current;
    const target = btn ? findPerchTarget(btn) : null;

    if (!start.moved) {
      triggerTapOrHop();
      return;
    }

    // If user dropped him above the visible app bar / pill -> perch & play story!
    if (target && offset.y <= target.dy + 22) {
      runPerchStory(target);
      return;
    }

    // Normal drop back to the progress bar
    schedule(() => setShowCloud(false), 3200);
    dropBackToBar();
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerTapOrHop();
    }
  }

  const isAirborne = state === 'dragging' || state === 'hopping' || state === 'perch-leap';
  const isWalkingOnPerch = state === 'perch-walk';
  const isLandedSquash = state === 'falling' || state === 'perched';
  const tilt =
    state === 'dragging'
      ? Math.max(-18, Math.min(18, offset.x * 0.28))
      : state === 'hopping' || state === 'perch-leap'
        ? -8
        : 0;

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
      : state === 'perch-walk'
        ? 'transition-transform duration-700 ease-in-out motion-reduce:transition-none'
        : state === 'perched'
          ? 'transition-transform duration-250 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none'
          : state === 'hopping' || state === 'perch-leap'
            ? 'transition-transform duration-280 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
            : state === 'falling'
              ? 'transition-transform duration-500 ease-[cubic-bezier(0.34,1.5,0.64,1)] motion-reduce:transition-none'
              : 'transition-transform duration-200 ease-out motion-reduce:transition-none';

  return (
    <div className="relative flex flex-col items-center">
      {/* Cloud Speech Bubble */}
      <div
        aria-live="polite"
        data-student-cloud="true"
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
        ref={btnRef}
        type="button"
        data-student-state={state}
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
            isAirborne
              ? 'student-airborne'
              : isLandedSquash
                ? 'student-landed'
                : isWalkingOnPerch || running
                  ? 'student-running'
                  : ''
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
