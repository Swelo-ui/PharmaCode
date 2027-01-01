import { SEMESTERS } from '@/lib/syllabus';
import { catalog } from '@/lib/tools/catalog';
import { getAllSem1Units, getSem1UnitPath } from '@/lib/sem1-notes';
import { getAllSem2Units, getSem2UnitPath } from '@/lib/sem2-notes';
import { getAllSem1McqSets, getSem1McqPath } from '@/lib/sem1-mcqs';
import { getAllSem2McqSets, getSem2McqPath } from '@/lib/sem2-mcqs';
import type { Entry } from './match';
import { GUIDES } from './guides';
import blogs from './blogs.json';

// Server only: send links and searchable labels, never lessons or question banks.
export const index: Entry[] = SEMESTERS.flatMap(sem => sem.subjects.map<Entry>(sub => ({
    kind: 'Subject', code: sub.code, title: sub.name,
    href: `/syllabus/semester-${sem.num}/${sub.slug}/`,
    keywords: `semester ${sem.num} syllabus ` + sub.units.flatMap(u => [u.title, ...u.topics]).join(' '),
})));

for (const [units, unitPath, sets, mcqPath] of [
    [getAllSem1Units(), getSem1UnitPath, getAllSem1McqSets(), getSem1McqPath],
    [getAllSem2Units(), getSem2UnitPath, getAllSem2McqSets(), getSem2McqPath],
] as const) {
    for (const set of sets) index.push({
        kind: 'MCQs', code: set.code, title: set.subjectName,
        href: mcqPath(set.codeSlug), keywords: `${set.subjectShortName} quiz practice questions`,
    });
    for (const unit of units) index.push({
        kind: 'Notes', code: unit.code, title: `${unit.subjectName} · Unit ${unit.unitNum}: ${unit.unitTitle}`,
        href: unitPath(unit.codeSlug, unit.unitSlug), keywords: `${unit.subjectShortName} pdf unit ${unit.unitRoman}`,
    });
}
for (const [title, href, category, description] of Object.values(catalog)) {
    index.push({ kind: 'Tool', title, href, keywords: `${category} ${description}` });
}
for (const { title, href } of blogs) {
    const guide = GUIDES.find(item => item.href === href);
    index.push({ kind: 'Blog', title, href, keywords: `${href} ${guide?.description ?? ''} ${guide?.tag ?? ''}` });
}
