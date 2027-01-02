import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../app/search/page.tsx', import.meta.url), 'utf8');
const empty = page.split('data-search-empty-state="true"')[1]?.split('{results.map')[0];

test('empty search offers direct retries and preserves alternate routes', () => {
    assert.ok(empty);
    for (const route of ['href="/search/?q=BP101T"', 'href="/search/?q=Pharmacology"', 'href="/syllabus/"', 'href="/notes/"', 'playStoreUrl("search_empty")']) {
        assert.ok(empty.includes(route), `Missing ${route}`);
    }
});
