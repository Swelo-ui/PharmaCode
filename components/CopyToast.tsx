'use client';

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

const COPY_MESSAGES = [
  'Copied! Exam me yaad rakhna 😎',
  'Radhe Radhe! Achhe se revision karna 🌸',
  'Formula copy hua — ab practice bhi kar lena! 📚',
  'Nice! Unit-1 ki taiyari solid chal rahi hai 🔥',
  'Copied! Endpoint tak focus rakhna 🧪',
  'Shree Radharani ki kripa se sab yaad rahega 🙏',
  'Copy done! Practical file me kaam aayega 🥼',
  'Great pick! GPAT notes me jod lo 🎯',
] as const;

export function CopyToast() {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const lastIndexRef = useRef(-1);
  const hideTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onCopy = () => {
      const selection = window.getSelection?.()?.toString().trim() ?? '';
      if (selection.length < 2) return;

      let next = Math.floor(Math.random() * COPY_MESSAGES.length);
      if (next === lastIndexRef.current && COPY_MESSAGES.length > 1) {
        next = (next + 1) % COPY_MESSAGES.length;
      }
      lastIndexRef.current = next;

      setMessage(COPY_MESSAGES[next]);
      setVisible(true);
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => {
        setVisible(false);
      }, 2400);
    };

    document.addEventListener('copy', onCopy, { passive: true });
    return () => {
      document.removeEventListener('copy', onCopy);
      window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-copy-toast="true"
      aria-hidden={!visible}
      className={`pointer-events-none fixed left-1/2 top-[76px] z-30 -translate-x-1/2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-95'
      }`}
    >
      <div className="inline-flex max-w-[90vw] items-center gap-2 rounded-full border border-[#C7D7FE] bg-[#0F1D5C] px-4 py-2 font-sans text-[12px] font-bold text-white shadow-[0_10px_28px_rgba(15,29,92,0.28)]">
        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-white">
          <Check size={11} strokeWidth={3} aria-hidden="true" />
        </span>
        <span className="truncate">{message}</span>
      </div>
    </div>
  );
}
