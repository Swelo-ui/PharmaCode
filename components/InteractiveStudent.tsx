'use client';

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { GooglePlayIcon } from '@/components/GooglePlayIcon';
import { playStoreUrl } from '@/lib/site';

interface CloudMessage {
  text: string;
  showAppCta?: boolean;
}

const STUDENT_QUOTES: readonly CloudMessage[] = [
  { text: 'Arre bhai, GPAT to de lene de! 😅' },
  { text: 'Ek drop zyada… aur poori zindagi dark pink! 🧪' },
  { text: 'Viva se pehle sirf Bhagwan aur Unit-1 bacha hai! 🙏' },
  { text: 'Chhod de bhai, PharmaCode pe notes padhne de! 📚' },
  { text: 'Kal se pakka padhunga — Day 47! 🔥' },
  { text: 'Side effects of B.Pharm: chai + HPLC dreams ☕' },
  { text: 'Molarity galat nikli, confidence phir bhi 100%! 💯' },
  { text: 'Ruk mat future pharmacist — ek unit aur! 🚀' },
  { text: 'Practical file complete hona hi asli superpower hai! 🦸' },
  { text: 'Paracetamol 500mg bhi is syllabus ka dard nahi mita sakti! 😂' },
  { text: 'Aaj ka backlog kal ka topper moment banega! 💪' },
  { text: 'Sar ne bola "very easy chapter"… 92 pages ka tha! 😭' },
  { text: 'GPAT crack karna hai, hawa me latakna nahi! 🎯' },
  { text: 'Benzene ring ki tarah focus stable rakh bhai! ⬡' },
  { text: 'Shelf-life kam ho rahi hai, padhai start kar de! ⏳' },
  { text: 'Lab coat pehen ke scientist wali feel alag hi hai! 🥼' },
  { text: 'Ek revision aur — exam hall me smile pakki! ✨' },
  { text: 'Pharmacognosy ke biological sources yaad hue kya? 🌿' },
  { text: 'No distraction, only absorption & distribution! 💊' },
  { text: 'Uth ja champion, PharmaCode tera saath dega! 💙' },
  { text: 'Offline Sem 1–2 PDFs chahiye? App pe mil jayenge! 📲', showAppCta: true },
  { text: 'Doubt aaya? PharmaHelper AI Hinglish me samjha dega! 🤖', showAppCta: true },
  { text: 'Bina internet hostel me padhna hai? App try kar! 📶', showAppCta: true },
  { text: 'PV & Regulatory Affairs interview kits app pe ready hain! 💼', showAppCta: true },
  { text: 'GPAT Mock CBT test diya kya aaj? Score check kar! 📝' },
  { text: 'Bioavailability 100% tabhi hogi jab focus solid ho! 🧠' },
  { text: 'Zero-order kinetics ki tarah steady padh bhai! 📈' },
  { text: 'Backlog ka half-life kam kar — aaj hi start! ⏱️' },
];

const TEASE_MEDIUM: readonly CloudMessage[] = [
  { text: 'Bhai dubara utha diya? Notes kholo na! 👀' },
  { text: 'Exam hall me itni practice hoti to AIR-1 pakka tha! 😅' },
  { text: 'Arey bas bhi kar, mera titration pending hai! 🧪' },
  { text: 'Phir se?! Pakka procrastinate kar raha hai tu! 😂' },
];

const TEASE_HIGH: readonly CloudMessage[] = [
  { text: 'Arre bhai kitne maze lega mere, padhai karle! 😭📚' },
  { text: 'Hath jod ke bol raha hoon… ab padh le bhai! 🙏' },
  { text: 'Itna time PharmaCode App pe diya hota to topper ban jata! 🚀', showAppCta: true },
  { text: 'Bas kar dost! Mere ghutne dukh gaye kood-kood ke! 🦵😂', showAppCta: true },
];

const PERCH_STORIES: readonly {
  land: string;
  walk: string;
  jump: string;
  showAppCta?: boolean;
}[] = [
  {
    land: 'Oye! Main iske upar kaise chadh gaya?! 😅',
    walk: 'Ab yaha se aage kya karu? 🤔',
    jump: 'Chalo neeche kood ke padhai shuru! 🚀',
  },
  {
    land: 'Are wah! VIP balcony mil gayi! 😎',
    walk: 'Wait… neeche to App button hai! 📲',
    jump: 'Wapas track pe — GPAT bula raha hai! 🏃',
    showAppCta: true,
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
  {
    land: 'Top floor se hostel ka view mast hai! 🏙️',
    walk: 'Wi-Fi gaya to Offline PDF App kaam aayega! 📶',
    jump: 'Chalo neeche — notes wait kar rahe hain! 📚',
    showAppCta: true,
  },
  {
    land: 'Parkour master B.Pharm edition! 🤸',
    walk: 'Prof ne dekh liya to attendance cut jayegi! 😬',
    jump: 'Bhaago bhai lab ki taraf! 🥼',
  },
  {
    land: 'Itni height pe toh stability test pass ho gaya! 🔬',
    walk: 'Neeche PharmaHelper AI hai, doubt pooch le! 🤖',
    jump: 'Landing gear down… padhai mode ON! 🎯',
    showAppCta: true,
  },
  {
    land: 'Bhai ye lift free me chala di tune! 🛗',
    walk: 'GPAT 2027 tak yahi sprint chalega! 🔥',
    jump: 'Wapas running track pe — chal saath padhte hain! 💙',
  },
];

type StudentState =
  | 'idle'
  | 'dragging'
  | 'hopping'
  | 'perched'
  | 'perch-walk'
  | 'perch-leap'
  | 'falling';

interface InteractiveStudentProps {
  running: boolean;
  percent: number;
}

const MAX_LIFT_UP = -160;
const MAX_PULL_DOWN = 0;
const MAX_DRAG_X = 96;
const TAP_THRESHOLD_PX = 8;

function findPerchTarget(btnEl: HTMLButtonElement): { dx: number; dy: number; walkX: number } | null {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>('[data-app-prompt-surface]')
  );
  const btnRect = btnEl.getBoundingClientRect();
  const btnCenterX = btnRect.left + btnRect.width / 2;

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

    if (rect.top >= restBottom - 20) continue;

    const marginX = 28;
    const overlapsHorizontally =
      btnCenterX >= rect.left - marginX && btnCenterX <= rect.right + marginX;
    if (!overlapsHorizontally) continue;

    const pad = 20;
    const clampedX = Math.max(rect.left + pad, Math.min(rect.right - pad, btnCenterX));
    const dx = clampedX - restCenterX;
    const dy = rect.top - restBottom + 4;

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
  const [cloud, setCloud] = useState<CloudMessage | null>(null);
  const [showCloud, setShowCloud] = useState(false);

  const btnRef = useRef<HTMLButtonElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const grabCountRef = useRef(0);
  const lastQuoteIndexRef = useRef(-1);
  const lastStoryIndexRef = useRef(-1);
  const lastTeaseIndexRef = useRef(-1);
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

  function pickFrom<T>(list: readonly T[], lastRef: { current: number }): T {
    let next = Math.floor(Math.random() * list.length);
    if (next === lastRef.current && list.length > 1) {
      next = (next + 1) % list.length;
    }
    lastRef.current = next;
    return list[next];
  }

  function pickMessageForCount(count: number): CloudMessage {
    if (count >= 5) {
      // First time hitting 5+ grabs -> guarantee the iconic line the user asked for!
      if (count === 5) {
        return { text: 'Arre bhai kitne maze lega mere, padhai karle! 😭📚', showAppCta: true };
      }
      return pickFrom(TEASE_HIGH, lastTeaseIndexRef);
    }
    if (count >= 3 && count % 2 === 1) {
      return pickFrom(TEASE_MEDIUM, lastTeaseIndexRef);
    }
    return pickFrom(STUDENT_QUOTES, lastQuoteIndexRef);
  }

  function showCloudMessage(msg: CloudMessage, autoHideMs = 4000) {
    setCloud(msg);
    setShowCloud(true);
    if (autoHideMs > 0) {
      schedule(() => setShowCloud(false), msg.showAppCta ? Math.max(autoHideMs, 5200) : autoHideMs);
    }
  }

  function dropBackToBar() {
    setState('falling');
    setOffset({ x: 0, y: 0 });
    schedule(() => setState('idle'), 520);
  }

  function runPerchStory(target: { dx: number; dy: number; walkX: number }, count: number) {
    clearAllTimers();

    // If user keeps teasing him 5+ times, lead with the hilarious scolding!
    if (count === 5) {
      setState('perched');
      setOffset({ x: target.dx, y: target.dy });
      showCloudMessage({ text: 'Arre bhai kitne maze lega mere, padhai karle! 😭📚' }, 0);

      schedule(() => {
        setState('perch-walk');
        setOffset({ x: target.walkX, y: target.dy });
        setCloud({ text: 'Ab wapas neeche jaake app khol le! 📲', showAppCta: true });
      }, 1450);

      schedule(() => {
        setState('perch-leap');
        setOffset({ x: target.walkX * 0.65, y: target.dy - 24 });
        setCloud({ text: 'Chalo padhai mode ON! 🚀', showAppCta: true });
      }, 3200);

      schedule(() => dropBackToBar(), 3520);
      schedule(() => setShowCloud(false), 5400);
      return;
    }

    const story = pickFrom(PERCH_STORIES, lastStoryIndexRef);

    setState('perched');
    setOffset({ x: target.dx, y: target.dy });
    showCloudMessage({ text: story.land }, 0);

    schedule(() => {
      setState('perch-walk');
      setOffset({ x: target.walkX, y: target.dy });
      setCloud({ text: story.walk, showAppCta: story.showAppCta });
    }, 1350);

    schedule(() => {
      setState('perch-leap');
      setOffset({ x: target.walkX * 0.65, y: target.dy - 24 });
      setCloud({ text: story.jump, showAppCta: story.showAppCta });
    }, 3100);

    schedule(() => dropBackToBar(), 3420);
    schedule(() => setShowCloud(false), story.showAppCta ? 5400 : 4500);
  }

  function triggerTapOrHop(nextCount: number) {
    clearAllTimers();
    const btn = btnRef.current;
    const target = btn ? findPerchTarget(btn) : null;

    if (target) {
      setState('hopping');
      setOffset({ x: target.dx * 0.6, y: target.dy - 22 });
      showCloudMessage({ text: 'Up we go! 🚀' }, 0);
      schedule(() => runPerchStory(target, nextCount), 260);
      return;
    }

    showCloudMessage(pickMessageForCount(nextCount), 4000);
    setState('hopping');
    setOffset({ x: 0, y: -68 });
    schedule(() => dropBackToBar(), 320);
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    clearAllTimers();

    const nextCount = grabCountRef.current + 1;
    grabCountRef.current = nextCount;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setState('dragging');
    showCloudMessage(pickMessageForCount(nextCount), 0);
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

    const currentCount = grabCountRef.current;
    const btn = btnRef.current;
    const target = btn ? findPerchTarget(btn) : null;

    if (!start.moved) {
      triggerTapOrHop(currentCount);
      return;
    }

    if (target && offset.y <= target.dy + 22) {
      runPerchStory(target, currentCount);
      return;
    }

    schedule(() => setShowCloud(false), cloud?.showAppCta ? 5000 : 3400);
    dropBackToBar();
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const nextCount = grabCountRef.current + 1;
      grabCountRef.current = nextCount;
      triggerTapOrHop(nextCount);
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
        className={`absolute bottom-full mb-2 z-50 ${alignClass} transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          showCloud && cloud
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-90 translate-y-2 pointer-events-none'
        }`}
        style={{
          marginBottom: `${Math.max(8, Math.abs(offset.y) + 8)}px`,
        }}
      >
        <div className="relative w-max max-w-[min(248px,80vw)] rounded-[20px] border border-[#C7D7FE] bg-white px-3.5 py-2 text-center font-sans text-[11.5px] sm:text-[12px] font-bold leading-snug text-[#0F1D5C] shadow-[0_10px_28px_rgba(15,29,92,0.18)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 left-4 h-3 w-3 rounded-full border-t border-l border-[#C7D7FE] bg-white"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-8 h-3.5 w-3.5 rounded-full border-t border-[#C7D7FE] bg-white"
          />
          <span className="relative z-10 block">{cloud?.text}</span>

          {cloud?.showAppCta && (
            <a
              href={playStoreUrl('mascot_cloud')}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 mt-1.5 inline-flex min-h-[30px] items-center gap-1.5 rounded-full bg-[#0F1D5C] px-3 py-1 font-sans text-[11px] font-bold text-white shadow-xs transition-transform hover:bg-[#1A2B6B] active:scale-95"
            >
              <GooglePlayIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Get PharmaCode App</span>
            </a>
          )}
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
        data-grab-count={grabCountRef.current}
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
