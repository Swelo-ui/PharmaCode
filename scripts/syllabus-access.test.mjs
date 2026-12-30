import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const page = path => readFileSync(new URL(`../app/syllabus/${path}page.tsx`, import.meta.url), 'utf8');
const subject = page('[semSlug]/[subjectSlug]/');

for (const [name, source] of [['index', page('')], ['semester', page('[semSlug]/')], ['subject', subject]]) {
  test(`${name} copy does not promise free downloads or a fixed unit count`, () => {
    const claims = source.match(/notes PDF|free (?:unit |B\.Pharm )?notes|"Free", "Downloads"|5-unit topics|Free PDFs? on Play Store App/gi);
    assert.deepEqual(claims, null);
  });
}

test('unit cards do not link students to the app store', () => {
  const unit = subject.match(/function UnitCard\([\s\S]*?\n\}\s*\n/)?.[0];
  assert.ok(unit);
  assert.doesNotMatch(unit, /playStoreUrl|PlayStoreBanner|Play Store/i);
});

test('subject pages retain sample previews and label the app link as Google Play', () => {
  assert.match(subject, /subjectPreview && \(\s*<NotesPreviewSection/);
  assert.match(subject, /href=\{SITE.playStoreUrl\}[^>]*>[^]*?Google Play\s*<\/a>/);
});
