import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(path,'utf8');
for (const sem of [1,2]) test(`Sem ${sem} preview metadata`,()=>{
 const units=JSON.parse(read(`lib/sem${sem}-notes-data.json`));
 const previews=JSON.parse(read(`lib/sem${sem}-unit-previews.json`));
 assert.equal(units.length,30);
 for(const u of units){
 const images=previews[`${u.codeSlug}/${u.unitSlug}`];
 assert.equal(images.length,5);
 for(const text of [...u.sections.map(s=>s.heading),...images.flatMap(i=>[i.topic,i.alt,i.title,i.caption])]){
 assert.ok(text); assert.doesNotMatch(text,/\b(Iub|Elisa|Lfts|Rfts|Mm|Lb|Ph(?!\.))\b/);
 }
 }
});
test('semester shelf',()=>assert.ok(!read('app/notes/semester-2/page.tsx').includes('getAllAffiliateBooks().slice')));
test('footer coverage',()=>assert.ok(read('components/Footer.tsx').includes('Sem 1 and Sem 2')));
test('preview clones are not image nodes',()=>assert.ok(!read('components/UnitPreviewMarquee.tsx').includes('alt={isClone')));
