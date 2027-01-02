import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import * as site from '../lib/site.ts';

function checkLink(link, campaign) {
    const url = new URL(link);
    assert.equal(url.searchParams.get('id'), 'com.pharmacode.bpharm');
    const tags = new URLSearchParams(url.searchParams.get('referrer'));
    assert.equal(tags.get('utm_source'), 'pharmacode.in');
    assert.equal(tags.get('utm_medium'), 'referral');
    assert.equal(tags.get('utm_campaign'), campaign);
    url.searchParams.delete('referrer');
    assert.equal(url.href, site.SITE.playStoreUrl);
}

test('Play links keep placement tags inside the referrer', () => {
    for (const name of ['footer', 'sem1_pdf', 'notes & syllabus']) checkLink(site.playStoreUrl(name), name);
});

test('manifest prefers the same Android app', () => {
    const manifest = JSON.parse(readFileSync(new URL('../public/site.webmanifest', import.meta.url), 'utf8'));
    assert.equal(manifest.prefer_related_applications, true);
    const app = manifest.related_applications.find(item => item.platform === 'play');
    assert.equal(app.id, 'com.pharmacode.bpharm');
    checkLink(app.url, 'native_manifest');
});
