import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(path, 'utf8');
test('semester data stays server-side with decorative artwork and pointer reset', () => {
  const card = read('components/SemCard.tsx');
  assert.ok(!card.includes('use client') && card.includes('<Illustration aria-hidden'));
  const magnet = read('components/MagneticLink.tsx');
  for (const token of ['onPointerCancel','onPointerLeave','pointerType','prefers-reduced-motion']) assert.ok(magnet.includes(token), token);
});
test('accordion connects controls and hides collapsed answers without height cap', () => {
  const faq = read('components/HomepageFaqs.tsx');
  assert.ok(faq.includes('aria-controls') && faq.includes('aria-hidden={!isOpen}') && !faq.includes('maxHeight'));
});
test('copy reports failure, cleans up and announces feedback', () => {
  const copy = read('components/CopyCodeBlock.tsx');
  for (const token of ['role="status"','clearTimeout','finally','if (!document.execCommand','min-h-[44px]']) assert.ok(copy.includes(token), token);
});
test('hero motion is opt-in and buttons have focus styles', () => {
  assert.ok(read('app/page.tsx').includes('motion.mascot'));
  const css = read('components/StudyMotion.module.css');
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion: no-preference/);
});
