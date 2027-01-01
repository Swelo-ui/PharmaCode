import test from 'node:test';
import assert from 'node:assert/strict';
import { restore, toggleBookmark, previews } from '../components/sem1ReaderState.ts';

test('invalid storage falls back to page one', () => {
  for (const raw of [null, '{', 'null', '{"page":"2","bookmarks":true}']) {
    assert.deepEqual(restore(raw, 4), { page: 1, bookmarks: [] });
  }
});
test('shorter document clamps resume and filters stale bookmarks', () => {
  assert.deepEqual(restore('{"page":10,"bookmarks":[3,0,2,3,1.2,9,"1"]}', 4), { page: 4, bookmarks: [2,3] });
});
test('bookmarks toggle without mutating the previous list', () => {
  const old = [3];
  assert.deepEqual(toggleBookmark(old, 1), [1,3]);
  assert.deepEqual(toggleBookmark(old, 3), []);
  assert.deepEqual(old, [3]);
});
test('only three nearby previews, including document boundaries', () => {
  assert.deepEqual(previews(1, 2), [1,2]);
  assert.deepEqual(previews(50, 100), [49,50,51]);
  assert.deepEqual(previews(100, 100), [98,99,100]);
});
