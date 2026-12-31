import test from 'node:test';
import assert from 'node:assert/strict';
import { createGesture } from '../lib/lotusGesture.ts';

test('opens only on tap five and resets', () => {
    const tap = createGesture();
    assert.deepEqual([0,300,600,900,1200,1300].map(tap), [false,false,false,false,true,false]);
});
test('old taps expire without discarding recent ones', () => {
    const tap = createGesture();
    assert.deepEqual([0,2500,2800,3000,3200,3400].map(tap), [false,false,false,false,false,true]);
});

import { readFileSync, statSync } from 'node:fs';
test('lotus art is lightweight and motion is optional', () => {
    assert.ok(statSync('public/lotus-blessing.webp').size < 120000);
    assert.match(readFileSync('components/LotusBlessing.module.css','utf8'), /prefers-reduced-motion: reduce/);
    assert.match(readFileSync('components/Navbar.tsx','utf8'), /showLotus && <LotusBlessing/);
});
