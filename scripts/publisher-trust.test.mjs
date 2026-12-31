import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const text = path => readFileSync(path, 'utf8');
test('privacy explains identifiers and how Google uses partner data', () => {
  const policy = text('app/privacy-policy/page.tsx');
  for (const term of ['IP address', 'web beacon', 'policies.google.com/technologies/partner-sites', 'adssettings.google.com']) assert.ok(policy.includes(term), term);
});
test('student testimonials do not advertise unverified aggregate figures', () => {
  assert.doesNotMatch(text('components/StudentReviewsMarquee.tsx'), /4\.8\/5 Average Rating|500\+ Pharmacy Students/);
  assert.doesNotMatch(text('app/about/page.tsx'), /5000\+ Happy Students|Daily Updated Content/);
});
test('academic examples distinguish revision aids from clinical and regulatory instructions', () => {
  const qa = text('app/blog/qa-qms-mastery-kit/page.tsx');
  assert.ok(!qa.includes('CAPA closure in 30 days') && qa.includes('Q10_Guideline.pdf'));
  const gpat = text('app/blog/gpat-pharmacology-quick-revision-notes/page.tsx');
  assert.ok(gpat.includes('common-specific-antidotes') && gpat.includes('not a treatment guide'));
});
test('Analytics route tracker omits raw search parameters', () => {
  assert.ok(!text('components/GoogleAnalytics.tsx').includes('searchParams?.toString()'));
});
test('preview, subject rows and schema describe actual access', () => {
  for (const file of ['components/NotesPreviewSection.tsx', 'components/SubjectRow.tsx', 'components/BP101TUnit1Notes.tsx', 'lib/schema.ts']) {
    assert.ok(!/Get all 5 unit PDFs|Download Free Notes on Play Store|Full 5-Unit Handwritten PDF|notes PDF for all 8 semesters/.test(text(file)), file);
  }
  assert.ok(!text('lib/reviews.ts').includes('...CURATED_REVIEWS'));
  assert.ok(!text('lib/reviews.ts').includes('integerValue ?? 5'));
});
test('notes lead with web content, QA guide teaches before selling', () => {
  const notes = text('app/notes/page.tsx');
  const qa = text('app/blog/qa-qms-mastery-kit/page.tsx');
  assert.ok(notes.indexOf('/api/pdfs/download/') < notes.indexOf('<PlayStoreBanner'));
  assert.ok(qa.indexOf('</table>') < qa.indexOf('id="get-guide"'));
  assert.ok(!qa.includes('notify QA within 24 hours'));
});
test('GPAT distinguishes model papers from past questions', () => {
  const mock = text('app/gpat-mock/page.tsx');
  assert.ok(/model paper/i.test(mock));
  for (const path of ['app/gpat-mock/page.tsx','app/llms.txt/route.ts','app/llms-full.txt/route.ts']) assert.ok(!/783 (?:solved )?PYQs|583 (?:source-verified )?Pharmacist exam PYQs|real exam source/i.test(text(path)),path);
});
test('founder introduction directs readers to the personal LinkedIn profile', () => {
  const section = text('app/about/page.tsx').split('id="founder"')[1].split('</section>')[0];
  const link = section.split('href="https://www.linkedin.com/in/himanshu-sharma-374421326/"')[1].split('</a>')[0];
  assert.match(link, /View full profile on LinkedIn/);
  assert.ok(section.includes('mailto:himanshusharma.shriram@gmail.com'));
  assert.ok(!section.includes('break-all'));
});
test('founder profile leads with the name and a short biography instead of a CV', () => {
  const section = text('app/about/page.tsx').split('id="founder"')[1].split('</section>')[0];
  assert.match(section, /<h2[^>]*>Himanshu Sharma<\/h2>/);
  assert.ok(section.includes('Our founder') && !section.includes('<dl'));
});
test('syllabus bibliography stays separate from sponsored book recommendations', () => {
  const page = text('app/syllabus/[semSlug]/[subjectSlug]/page.tsx');
  assert.ok(!page.includes('resolveReferenceAffiliateLink') && !page.includes('>URL:</span>'));
  assert.ok(page.includes('alternates: { canonical }') && page.includes('<RecommendedBooks'));
  assert.ok(page.includes('href={sourceUrl}'));
});
test('Amazon tracking is explained in the privacy notice', () => {
  assert.ok(text('app/privacy-policy/page.tsx').includes('Amazon Associates'));
});
test('each bibliography link labels only its own URL', () => {
  assert.ok(!text('lib/syllabus.ts').includes('intro.ht ml'));
  const page = text('app/syllabus/[semSlug]/[subjectSlug]/page.tsx');
  assert.match(page, /href=\{sourceUrl\}[^>]*>\s*\{sourceUrl\}/);
});
