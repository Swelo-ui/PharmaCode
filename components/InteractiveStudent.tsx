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
  { text: 'Radhe Radhe! Man shant rakh, sab achha hoga! 🙏' },
  { text: 'Shree Radharani ki kripa se mehnat kabhi bekar nahi jati! 🌸' },
  { text: 'Radhe Radhe bol ke shuru kar — focus apne aap banega! ✨' },
  { text: 'Barsane wali ki dua + teri mehnat = success pakki! 🌺' },
  { text: 'Tension mat le bhai, Radharani sab sambhal lengi! 🙏💙' },
  { text: 'Radhe Radhe! Ek unit aur complete kar le aaj! 🌸' },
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
  showAppCta?: boolean;
}[] = [
  {
    land: 'Oye! Main iske upar kaise chadh gaya?! 😅',
    walk: 'Ab yaha se aage kya karu? 🤔',
  },
  {
    land: 'Are wah! VIP balcony mil gayi! 😎',
    walk: 'Wait… neeche to App button hai! 📲',
    showAppCta: true,
  },
  {
    land: 'Whoa! Soft landing on PharmaCode! 🪂',
    walk: 'Upar se syllabus aur bhi bada lag raha hai! 😭',
  },
  {
    land: 'Main chhat pe aa gaya bhai! 🥳',
    walk: 'Ab neeche kaise utru? Koyi jugaad lagao! 😂',
  },
  {
    land: 'Top floor se hostel ka view mast hai! 🏙️',
    walk: 'Wi-Fi gaya to Offline PDF App kaam aayega! 📶',
    showAppCta: true,
  },
  {
    land: 'Parkour master B.Pharm edition! 🤸',
    walk: 'Prof ne dekh liya to attendance cut jayegi! 😬',
  },
  {
    land: 'Itni height pe stability test pass ho gaya! 🔬',
    walk: 'Neeche PharmaHelper AI hai, doubt pooch le! 🤖',
    showAppCta: true,
  },
  {
    land: 'Bhai ye lift free me chala di tune! 🛗',
    walk: 'GPAT 2027 tak yahi sprint chalega! 🔥',
  },
  {
    land: 'Radhe Radhe! Upar aake bada shant lag raha hai! 🌸',
    walk: 'Radharani ki kripa se mehnat rang layegi, tension mat le! 🙏',
  },
  {
    land: 'Shri Radhe! Thoda break le lo, paani pi lo! 💧',
    walk: 'Barsane wali ki dua ke saath wapas padhai pe! 🌺',
  },
];

type DescentMode = 'jump' | 'ladder' | 'balloon';

type StudentState =
  | 'idle'
  | 'dragging'
  | 'hopping'
  | 'perched'
  | 'perch-walk'
  | 'crouch'
  | 'arc-up'
  | 'arc-down'
  | 'ladder-climb'
  | 'balloon-float'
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

  // Prop visuals (pure SVG + GPU transforms)
  const [ladderMeta, setLadderMeta] = useState<{ x: number; height: number; closing: boolean } | null>(null);
  const [balloonMode, setBalloonMode] = useState<'none' | 'attached' | 'released'>('none');
  const [descentMode, setDescentMode] = useState<DescentMode>('jump');

  const btnRef = useRef<HTMLButtonElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const grabCountRef = useRef(0);
  const lastQuoteIndexRef = useRef(-1);
  const lastStoryIndexRef = useRef(-1);
  const lastTeaseIndexRef = useRef(-1);
  const lastDescentRef = useRef<DescentMode | null>(null);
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

  function pickDescentMode(): DescentMode {
    const modes: DescentMode[] = ['jump', 'ladder', 'balloon'];
    const pool = modes.filter((m) => m !== lastDescentRef.current);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    lastDescentRef.current = chosen;
    return chosen;
  }

  function pickMessageForCount(count: number): CloudMessage {
    if (count >= 5) {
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

  function clearProps() {
    setLadderMeta(null);
    setBalloonMode('none');
  }

  /** Smooth gravity drop back to the progress bar from any air position */
  function performRealDrop(fromX = 0) {
    // Small acceleration drop with juicy spring impact landing
    setState('falling');
    setOffset({ x: 0, y: 0 });
    void fromX;
    schedule(() => setState('idle'), 520);
  }

  /** Three realistic & playful descent styles from the app bar / pill */
  function executeDescent(mode: DescentMode, startX: number, startY: number, showAppCta?: boolean) {
    setDescentMode(mode);

    if (mode === 'ladder') {
      const height = Math.max(40, Math.abs(startY) + 4);
      setLadderMeta({ x: startX, height, closing: false });
      setState('ladder-climb');
      setCloud({ text: 'Ruko bhai, seedhi laga ke utarta hoon! 😄', showAppCta });

      // Real rung-by-rung stepping down (3 crisp pauses like actual climbing)
      schedule(() => setOffset({ x: startX, y: Math.round(startY * 0.7) }), 240);
      schedule(() => setOffset({ x: startX, y: Math.round(startY * 0.35) }), 640);
      schedule(() => setOffset({ x: startX, y: 0 }), 1040);
      // Fold ladder cleanly once feet touch the bar
      schedule(() => {
        setLadderMeta({ x: startX, height, closing: true });
        setState('falling');
        setOffset({ x: 0, y: 0 });
      }, 1480);
      schedule(() => {
        setLadderMeta(null);
        setState('idle');
      }, 1820);
      schedule(() => setShowCloud(false), showAppCta ? 3400 : 2700);
      return;
    }

    if (mode === 'balloon') {
      setBalloonMode('attached');
      setState('balloon-float');
      setCloud({ text: 'Balloon se VIP landing ho rahi hai bhai! 🎈', showAppCta });

      // Gentle buoyant float down (longer so the full balloon is unmistakably visible!)
      schedule(() => {
        setOffset({ x: startX * 0.35, y: 0 });
      }, 160);

      // Soft touch-down, balloon untethers & floats away upward
      schedule(() => {
        setBalloonMode('released');
        setState('falling');
        setOffset({ x: 0, y: 0 });
      }, 1820);

      schedule(() => {
        setState('idle');
      }, 2200);

      schedule(() => {
        setBalloonMode('none');
      }, 2750);

      schedule(() => setShowCloud(false), showAppCta ? 3800 : 3000);
      return;
    }

    // Default: 'jump' — Real parabolic arc (crouch -> launch apex -> gravity drop -> impact bounce)
    setState('crouch');
    setCloud({ text: '3… 2… 1… kood raha hoon! 🚀', showAppCta });

    schedule(() => {
      setState('arc-up');
      setOffset({ x: startX * 0.55, y: startY - 38 });
    }, 180);

    schedule(() => {
      setState('arc-down');
      setOffset({ x: 0, y: 0 });
    }, 450);

    schedule(() => {
      setState('falling');
    }, 760);

    schedule(() => {
      setState('idle');
    }, 1150);

    schedule(() => setShowCloud(false), showAppCta ? 2800 : 2100);
  }

  function runPerchStory(target: { dx: number; dy: number; walkX: number }, count: number) {
    clearAllTimers();
    clearProps();
    const mode = pickDescentMode();

    if (count === 5) {
      setState('perched');
      setOffset({ x: target.dx, y: target.dy });
      showCloudMessage({ text: 'Arre bhai kitne maze lega mere, padhai karle! 😭📚' }, 0);

      schedule(() => {
        setState('perch-walk');
        setOffset({ x: target.walkX, y: target.dy });
        setCloud({ text: 'Ab wapas neeche jaake app khol le! 📲', showAppCta: true });
      }, 1400);

      schedule(() => {
        executeDescent(mode, target.walkX, target.dy, true);
      }, 3050);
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
    }, 1300);

    schedule(() => {
      executeDescent(mode, target.walkX, target.dy, story.showAppCta);
    }, 2850);
  }

  function triggerTapOrHop(nextCount: number) {
    clearAllTimers();
    clearProps();
    const btn = btnRef.current;
    const target = btn ? findPerchTarget(btn) : null;

    if (target) {
      setState('hopping');
      setOffset({ x: target.dx * 0.6, y: target.dy - 26 });
      showCloudMessage({ text: 'Up we go! 🚀' }, 0);
      schedule(() => runPerchStory(target, nextCount), 270);
      return;
    }

    showCloudMessage(pickMessageForCount(nextCount), 4000);
    setState('arc-up');
    setOffset({ x: 0, y: -74 });
    schedule(() => {
      setState('arc-down');
      setOffset({ x: 0, y: 0 });
    }, 290);
    schedule(() => setState('falling'), 600);
    schedule(() => setState('idle'), 980);
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    clearAllTimers();
    clearProps();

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
    performRealDrop(offset.x);
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const nextCount = grabCountRef.current + 1;
      grabCountRef.current = nextCount;
      triggerTapOrHop(nextCount);
    }
  }

  const isAirborne = state === 'dragging' || state === 'hopping' || state === 'arc-up' || state === 'arc-down';
  const isWalkingOnPerch = state === 'perch-walk';
  const isClimbing = state === 'ladder-climb';
  const isBalloon = state === 'balloon-float';
  const isCrouching = state === 'crouch';
  const isLandedSquash = state === 'falling' || state === 'perched';

  const tilt =
    state === 'dragging'
      ? Math.max(-18, Math.min(18, offset.x * 0.28))
      : state === 'arc-up' || state === 'hopping'
        ? -14
        : state === 'arc-down'
          ? 12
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

  // Smooth real-time physics timings
  const transitionClass =
    state === 'dragging'
      ? 'transition-none'
      : state === 'balloon-float'
        ? 'transition-transform duration-[1660ms] ease-[cubic-bezier(0.37,0,0.63,1)] motion-reduce:transition-none'
        : state === 'ladder-climb'
          ? 'transition-transform duration-[320ms] ease-out motion-reduce:transition-none'
          : state === 'arc-up' || state === 'hopping'
            ? 'transition-transform duration-[270ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
            : state === 'arc-down'
              ? 'transition-transform duration-[310ms] ease-[cubic-bezier(0.55,0.06,0.68,0.19)] motion-reduce:transition-none'
              : state === 'perch-walk'
                ? 'transition-transform duration-700 ease-in-out motion-reduce:transition-none'
                : state === 'perched'
                  ? 'transition-transform duration-[260ms] ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none'
                  : state === 'falling'
                    ? 'transition-transform duration-[380ms] ease-[cubic-bezier(0.55,0.06,0.68,0.19)] motion-reduce:transition-none'
                    : 'transition-transform duration-200 ease-out motion-reduce:transition-none';

  // Freeze horizontal progress position while mascot is perched/climbing/floating
  // so slight scrolling never slides the ladder or mascot off the fixed app bar/pill.
  const ladderWrapperStyle = ladderMeta
    ? {
        left: `calc(50% + ${ladderMeta.x}px - 11px)`,
        width: '22px',
        height: `${ladderMeta.height}px`,
      }
    : undefined;

  // Keep speech cloud completely above the balloon + string so zero text is ever covered
  const cloudExtraLift = balloonMode === 'attached' ? 128 : ladderMeta ? 62 : 16;

  return (
    <div className="relative flex flex-col items-center">
      {/* Wooden Ladder Prop: X positioning lives on outer div so scaleY animation on inner SVG NEVER overwrites it */}
      {ladderMeta && (
        <div
          aria-hidden="true"
          data-student-prop="ladder"
          style={ladderWrapperStyle}
          className="pointer-events-none absolute bottom-0 z-30 overflow-visible"
        >
          <svg
            viewBox={`0 0 22 ${ladderMeta.height}`}
            className={`block h-full w-full overflow-visible ${
              ladderMeta.closing ? 'ladder-hide' : 'ladder-appear'
            }`}
          >
            {/* Side rails */}
            <line x1="4" y1="0" x2="4" y2={ladderMeta.height} stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="18" y1="0" x2="18" y2={ladderMeta.height} stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="4" y1="0" x2="4" y2={ladderMeta.height} stroke="#D97706" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="18" y1="0" x2="18" y2={ladderMeta.height} stroke="#D97706" strokeWidth="1.2" strokeLinecap="round" />
            {/* Rungs */}
            {Array.from({ length: Math.max(3, Math.floor(ladderMeta.height / 14)) }).map((_, i) => {
              const y = 8 + i * 13;
              if (y >= ladderMeta.height - 2) return null;
              return (
                <line
                  key={y}
                  x1="4"
                  y1={y}
                  x2="18"
                  y2={y}
                  stroke="#B45309"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        </div>
      )}

      {/* Cloud Speech Bubble */}
      <div
        aria-live="polite"
        data-student-cloud="true"
        className={`absolute z-40 ${alignClass} transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          showCloud && cloud
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-90 translate-y-2 pointer-events-none'
        }`}
        style={{
          bottom: `calc(100% + ${Math.max(cloudExtraLift, Math.abs(offset.y) + cloudExtraLift)}px)`,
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
        data-descent-mode={descentMode}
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
          state === 'dragging' || balloonMode !== 'none' ? 'cursor-grabbing z-50' : 'cursor-grab z-40'
        } ${transitionClass}`}
      >
        {/* Balloon Prop (attached to mascot hand while floating down, then releases upward!) */}
        {balloonMode !== 'none' && (
          <svg
            aria-hidden="true"
            data-student-prop="balloon"
            viewBox="0 0 40 66"
            className={`pointer-events-none absolute -top-[58px] left-1/2 -ml-[20px] z-50 h-[66px] w-[40px] overflow-visible drop-shadow-sm ${
              balloonMode === 'released' ? 'balloon-fly-away' : 'student-balloon-sway'
            }`}
          >
            {/* Curved string connected right into mascot's raised hand */}
            <path d="M20 35 Q16 46 20 62" fill="none" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
            {/* Balloon knot */}
            <path d="M17.5 33 L22.5 33 L20 36.5 Z" fill="#BE123C" />
            {/* Glossy balloon body */}
            <ellipse cx="20" cy="18" rx="14" ry="16" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.4" />
            <ellipse cx="14.5" cy="12" rx="3.4" ry="5.5" fill="#FECDD3" opacity="0.82" transform="rotate(-18 14.5 12)" />
          </svg>
        )}

        <svg
          aria-hidden="true"
          viewBox="0 0 36 36"
          className={`h-7 w-7 shrink-0 overflow-visible drop-shadow-xs ${
            isCrouching
              ? 'student-crouching'
              : isClimbing
                ? 'student-climbing'
                : isBalloon
                  ? 'student-balloon-sway'
                  : isAirborne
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
              d={isBalloon ? 'M19 15l1-9l-1-3' : 'M19 15.5l4.5 1.5l2-2.5'}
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
