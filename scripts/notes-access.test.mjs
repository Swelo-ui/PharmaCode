import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function source(path) {
  return readFileSync(new URL(`../app/${path}`, import.meta.url), 'utf8');
}

for (const page of ['page.tsx', 'notes/page.tsx', 'llms.txt/route.ts', 'llms-full.txt/route.ts']) {
  test(`${page} distinguishes syllabus coverage from PDF access`, () => {
    const text = source(page);
    const misleading = text.split('\n').filter(line => /100% free (?:PDF|to download)|(?:PDF notes|notes PDF|study kits) (?:free )?(?:for |covering |across |— )?all (?:8 )?semesters|notes PDF for 1st to 8th|5[- ]units?\b|88\+? subjects|Free Notes PDF Hub/i.test(line));
    assert.deepEqual(misleading, []);
    assert.ok(/preview/i.test(text) && /app/i.test(text) && /PDF/i.test(text));
  });
}

test('notes cards show actual unit counts and never label syllabus links as PDFs', () => {
  const notes = source('notes/page.tsx');
  assert.ok(notes.includes('{s.units.length}'));
  assert.ok(!notes.includes('${s.name} Notes PDF'));
});

test('website download list omits premium and missing URLs', () => {
  const notes = source('notes/page.tsx');
  assert.ok(/\.filter\(\(?pdf\)? => !pdf\.isPremium && pdf\.url\?*\.trim\(\)/.test(notes));
});
