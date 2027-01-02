import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowCopyToast } from '../lib/copy-feedback.ts';

test('show feedback only for nontrivial reading selections', () => {
  assert.equal(shouldShowCopyToast('  x ', false), false);
  assert.equal(shouldShowCopyToast('BP101T', false), true);
  assert.equal(shouldShowCopyToast('private text', true), false);
});
