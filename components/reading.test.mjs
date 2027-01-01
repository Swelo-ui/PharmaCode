import test from 'node:test';
import assert from 'node:assert/strict';
import { anchor, minutes, progress, readingRoute } from './reading.ts';

test('only posts and units', () => {
  for (const path of ['/blog/', '/notes/semester-1/', '/notes/semester-2/bp201t/mcq/']) assert.equal(readingRoute(path), false);
  for (const path of ['/blog/post/', '/notes/semester-2/bp201t/unit-i']) assert.equal(readingRoute(path), true);
});
test('stable multilingual slugs avoid existing IDs', () => {
  const used = new Set(['dose-response']);
  assert.equal(anchor('Dose & Response!', used), 'dose-response-2');
  assert.equal(anchor('Dose Response', used), 'dose-response-3');
  assert.equal(anchor('औषधि', used), 'औषधि');
  assert.equal(anchor('?', used), 'section');
});
test('time rounds up', () => {
  assert.equal(minutes(' a '), 1);
  assert.equal(minutes('word  '.repeat(201)), 2);
});
test('article bounds and short pages', () => {
  assert.deepEqual([200,0,-500,-1200].map(top => progress(top, 1600, 600)), [0,0,50,100]);
  assert.equal(progress(0, 600, 600), 100);
});
