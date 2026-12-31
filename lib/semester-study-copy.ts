import type { Sem1McqSet } from "./sem1-mcqs";

export const pciSyllabusUrl = "https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf";

export function semesterFaqs(semester: 1 | 2, stats: { subjectCount: number; unitCount: number }) {
    return [
        {
            q: `Where can I download free B.Pharm Semester ${semester} notes in PDF format?`,
            a: `Choose your subject code from the list above and open the unit you need. The download link is on the unit page. Semester ${semester} has ${stats.unitCount} unit PDFs across ${stats.subjectCount} theory subjects, so you can save one topic without downloading an entire textbook.`,
        },
        {
            q: "How do I check whether these notes match the new syllabus for 2026–27?",
            a: `Compare your university’s Semester ${semester} course codes and unit headings with the PCI B.Pharm syllabus linked below. The notes follow the NEP 2020 structure. If your college uses an earlier scheme, check the topics rather than relying on the semester number alone.`,
        },
        {
            q: "Can I revise online without downloading a PDF?",
            a: "Yes. Open a unit to read the notes in your browser. When you finish a topic, return to the subject and choose the MCQ quiz. Filter by unit to practise what you just studied, then check the explanations for any answers you missed.",
        },
        semester === 1 ? {
            q: "Where are the Semester 1 practical files?",
            a: "The practical file links appear below the theory notes table. Choose the lab code on your timetable to open the corresponding guide. Before writing up an experiment, check your department’s record format and use your own observations for the results section.",
        } : {
            q: "How should I use the Semester 2 MCQs before exams?",
            a: "Start with the quiz for the subject you are revising. Answer the questions from one unit without looking at the key, then compare your reasoning with the explanations. Return to the notes for unfamiliar terms before trying questions from another unit.",
        },
    ];
}

export function quizCopy(semester: 1 | 2, set: Sem1McqSet) {
    const { code, subjectShortName, items } = set;
    const unitCount = new Set(items.map(item => item.unitNum)).size;
    const subjectTitle = `${code} ${subjectShortName} MCQs with Answers`;
    return {
        title: subjectTitle.length <= 47 ? subjectTitle : `${code} MCQs with Answers | B.Pharm Sem ${semester}`,
        description: `Try ${items.length} ${code} MCQs on ${subjectShortName} for B.Pharm Semester ${semester}. Check answers and explanations, then revisit free unit notes PDFs.`,
        unitCount,
        faqs: [
            {
                q: `How many questions are in the ${code} quiz?`,
                a: `The ${code} quiz includes ${items.length} multiple-choice questions from ${unitCount} units of B.Pharm Semester ${semester}. Choose a unit for a short practice session or try the whole set. These are revision questions, not an official exam paper or a prediction of which topics will appear.`,
            },
            {
                q: `How can I check my ${code} answers?`,
                a: "Select an option in the quiz to see the correct answer and a short explanation. To review several questions together, open the answer key below. It lists the unit number, question, correct option and reasoning so you can identify topics to revisit.",
            },
            {
                q: `Where can I find free ${code} notes in PDF format?`,
                a: `The ${code} notes links are just below the answer key. Match the unit number beside a question to the unit you want to revise. Open that page to read the notes online or download the PDF for your next study session.`,
            },
        ],
    };
}
