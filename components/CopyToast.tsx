'use client';

import { useEffect, useState } from 'react';
import { shouldShowCopyToast } from '@/lib/copy-feedback';
import styles from './CopyToast.module.css';

const tips = [
  'Ab bina dekhe yaad karo!',
  'Apne words mein ek line likho.',
  'Kal quick revision kar lena.',
  'Radhe Radhe! Padhai jaari rakho.',
  'Isse ek viva question bana lo.',
];

export function CopyToast() {
  const [tip, setTip] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [hasDock, setHasDock] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    let index = Math.floor(Math.random() * tips.length);
    function onCopy(event: ClipboardEvent) {
      if (event.defaultPrevented) return;
      const target = event.target;
      const editable = target instanceof HTMLElement &&
        (target.isContentEditable || target.matches('input, textarea'));
      if (!shouldShowCopyToast(editable ? '' : window.getSelection()?.toString() ?? '', editable)) return;
      index = (index + 1 + Math.floor(Math.random() * (tips.length - 1))) % tips.length;
      setHasDock(Boolean(document.querySelector('[data-reading-dock="true"]')));
      setTip(tips[index]);
      setVisible(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setVisible(false), 2400);
    }
    document.addEventListener('copy', onCopy, { passive: true });
    return () => {
      document.removeEventListener('copy', onCopy);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`${styles.anchor} ${hasDock ? styles.withDock : ''}`}
    >
      {tip && (
        <div key={tip} className={styles.toast} data-copy-toast="true" aria-hidden={!visible}>
          <span className={styles.badge} aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path
                d="M3.2 8.4 6.5 11.7 13 4.6"
                stroke="#062C22"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
              />
            </svg>
          </span>
          <span className={styles.text}>
            <strong className="font-display">Copied</strong>
            <span className={styles.dot} aria-hidden="true">·</span>
            <span className={styles.tip}>{tip}</span>
          </span>
        </div>
      )}
    </div>
  );
}
