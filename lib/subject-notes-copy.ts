import type { Subject } from './syllabus';
import type { Sem1UnitNote } from './sem1-notes';

export function getSubjectNotesCopy(
    semester: number,
    subject: Subject,
    notes: Pick<Sem1UnitNote, 'code' | 'unitNum' | 'pdfPath' | 'subjectShortName'>[],
) {
    const { code, name, units } = subject;
    if ((semester !== 1 && semester !== 2) || subject.type !== 'T' || units.length !== 5 ||
        notes.length !== units.length || notes.some((unit, index) =>
            unit.code !== code || unit.unitNum !== index + 1 || !unit.pdfPath.trim())) return null;

    const titleName = name.length > 34 ? notes[0].subjectShortName : name;
    return {
        title: `${code} ${titleName} Notes PDF & Syllabus`,
        description: `${name} (${code}) notes PDFs for all 5 units. B.Pharm Sem ${semester} syllabus, 2026–27 (PCI NEP 2020).`,
        heading: `${name} (${code}) Notes & Syllabus`,
        question: `Where can I read ${code} notes for all 5 units?`,
        answer: `You can read all 5 units of ${name} (${code}) on PharmaCode without installing the app. Choose a unit below to read the full notes, open its PDF in your browser and practise exam questions. The syllabus lists the topics for each unit.`,
    };
}
