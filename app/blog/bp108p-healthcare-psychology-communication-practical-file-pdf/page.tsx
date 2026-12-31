import type { Metadata } from "next";
import { PracticalManualPage } from "@/components/PracticalManualPage";
import { absUrl, buildSocialMetadata } from "@/lib/site";

const PAGE_PATH = "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/";
const SEO_DESC =
    "Free download: 32-page BP108P Healthcare Psychology & Communication Skills Practical File PDF (B.Pharm Sem 1, PCI 2026). All 11 activities: SOLER, SPIKES, NURSE, SBAR, OARS, IEC poster & Gibbs log.";

export const metadata: Metadata = {
    title: "BP108P Healthcare Psychology & Communication Practical PDF Free",
    description: SEO_DESC,
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP108P practical file pdf free download",
        "healthcare psychology and communication skills practical pdf",
        "B.Pharm 1st semester communication skills practical file",
        "SPIKES protocol breaking bad news practical",
        "SBAR clinical handover practical pharmacy",
        "SOLER active listening posture diagram",
        "Gibbs reflective cycle journal template pdf",
        "BP108P viva questions and answers",
    ],
    ...buildSocialMetadata({
        title: "BP108P Healthcare Psychology & Communication Practical File PDF — Free",
        description: SEO_DESC,
        path: PAGE_PATH,
        imagePath: "/images/bp108p-preview/bp108p-healthcare-psychology-communication-practical-cover.webp",
        imageAlt: "BP108P Healthcare Psychology and Communication Skills Practical File PDF Cover — PharmaCode",
        type: "article",
    }),
};

export default function Bp108pPage() {
    return (
        <PracticalManualPage
            code="BP108P"
            subjectTitle="Healthcare Psychology and Communication Skills"
            h1="BP108P Healthcare Psychology & Communication Practical PDF — Free Download"
            pagePath={PAGE_PATH}
            syllabusPath="/syllabus/semester-1/bp108p-healthcare-psychology-and-communication-skills-practical/"
            apiPdfId="pdf-bp108p-practical"
            driveFileId="1naeGl3RaKK-CpJwGO1x4loCP7qjFWBWk"
            localPdfPath="https://cdn.pharmacode.in/pdfs/bp108p-healthcare-psychology-communication-practical-file-pci-2026.pdf"
            fileSize="6.24 MB"
            pages={32}
            hours={30}
            experimentLabel="11 Official"
            heroSummary="Download the complete 32-page A4 handwritten-style Healthcare Psychology and Communication Skills (Practical) — BP108P lab manual for B.Pharm Semester 1. Includes all 11 official PCI 2026 activities across 5 modules with textbook-grade vector diagrams (SOLER, Teach-Back, SPIKES, SBAR, OARS, Gibbs Cycle), sample IEC poster, Weeks 1–12 reflection logbook, and viva cheat sheet."
            quickAnswerHeading="What is inside the BP108P Healthcare Psychology Practical File PDF?"
            quickAnswerBody="The BP108P Practical File PDF is a 32-page, print-ready A4 manual aligned with the PCI B.Pharm 2026 NEP-2020 syllabus (1 credit, 30 hours, 50 marks). It covers role plays (chronic illness, SPIKES bad news, crisis listening), case studies (mental health, SBAR errors), peer OARS & teamwork, IEC poster design, health talk rubric, and Gibbs reflective logs."
            tableHeading="Which activities are included in BP108P Practical File?"
            tableLead="All 11 prescribed practical activities across the 5 official PCI modules are arranged as clean 2-page lab spreads with role-play prompts, observation logs, printable script/rubric cards, do's/don'ts, and viva Q&As."
            experiments={[
                { no: "1", name: "Counselling a Patient with Chronic Illness (5 A's & Teach-Back)", co: "CO1", pages: "6–7" },
                { no: "2", name: "Breaking Bad News in a Clinical Setting (SPIKES Protocol)", co: "CO1", pages: "8–9" },
                { no: "3", name: "Empathetic Listening in Crisis Response (NURSE Model)", co: "CO1", pages: "10–11" },
                { no: "4", name: "Case Study: Mental Health Cases in Primary Care (PHQ-2 / GAD-2)", co: "CO2", pages: "12–13" },
                { no: "5", name: "Case Study: Impact of Miscommunication in Errors (SBAR)", co: "CO2", pages: "14–15" },
                { no: "6", name: "Peer Practice: Reflective Listening & Paraphrasing (OARS)", co: "CO3", pages: "16–17" },
                { no: "7", name: "Peer Practice: Team Communication & Closed-Loop (CUS)", co: "CO3", pages: "18–19" },
                { no: "8", name: "Designing IEC Materials for Public Health Awareness", co: "CO4", pages: "20–21" },
                { no: "9", name: "Conducting a Mock Health Education Session (10-Min Talk)", co: "CO4", pages: "22–23" },
                { no: "10", name: "Weekly Self-Reflection on Emotions (Gibbs' Reflective Cycle)", co: "CO5", pages: "24–25" },
                { no: "11", name: "Semester Communication Skill Growth (Pre vs Post Portfolio)", co: "CO5", pages: "26–27" },
                { no: "B1", name: "Bonus: Printable Weeks 1–12 Reflection Logbook", co: "CO5", pages: "28" },
                { no: "B2", name: "Bonus: Sample IEC Awareness Poster (Stop Self-Medication)", co: "CO4", pages: "29" },
                { no: "B3", name: "Bonus: One-Page Viva Cheat Sheet (All Frameworks)", co: "—", pages: "30" },
            ]}
            previews={[
                {
                    src: "/images/bp108p-preview/bp108p-healthcare-psychology-communication-practical-cover.webp",
                    alt: "BP108P Healthcare Psychology and Communication Skills Practical File PDF cover page",
                    title: "Cover Page & Lab Manual Overview",
                    caption: "32-page full A4 handwritten-style manual aligned with PCI 2026 NEP-2020.",
                },
                {
                    src: "/images/bp108p-preview/bp108p-soler-active-listening-posture-diagram.webp",
                    alt: "SOLER active listening posture and healthcare communication loop diagram in BP108P PDF",
                    title: "SOLER Posture & Communication Loop",
                    caption: "Crisp 2D flat vector illustration covering Sit Squarely, Open, Lean, Eye Contact & Relax.",
                },
                {
                    src: "/images/bp108p-preview/bp108p-spikes-breaking-bad-news-protocol-preview.webp",
                    alt: "SPIKES 6-step protocol for breaking bad news diagram and table in BP108P practical PDF",
                    title: "SPIKES Bad-News Protocol (Exp 2)",
                    caption: "6-step visual staircase with exact starter sentences and empathy scripts.",
                },
                {
                    src: "/images/bp108p-preview/bp108p-sbar-clinical-handover-communication-preview.webp",
                    alt: "SBAR clinical handover communication diagram and LASA error table in BP108P PDF",
                    title: "SBAR Handover & Drug Errors (Exp 5)",
                    caption: "Structured Situation-Background-Assessment-Recommendation diagram + LASA guide.",
                },
            ]}
            faqs={[
                {
                    q: "Is the BP108P Healthcare Psychology Practical PDF free to download?",
                    a: "Yes. The full 32-page BP108P practical manual is 100% free to download directly on PharmaCode or preview in Google Drive without login, signup, or payment.",
                },
                {
                    q: "What are the main frameworks taught in BP108P?",
                    a: "Key frameworks include SOLER (active listening posture), 5 A's & Teach-Back (chronic care counselling), SPIKES (breaking bad news), NURSE (crisis empathy), SBAR & CUS (team safety), OARS (reflective listening), and Gibbs' 6-stage reflective cycle.",
                },
                {
                    q: "Does this PDF include the Weeks 1–12 self-reflection logbook?",
                    a: "Yes. Page 28 provides a printable Weeks 1–12 reflection and peer-feedback logbook with mentor sign-off, and Page 29 includes a model public health IEC awareness poster.",
                },
                {
                    q: "What is India's official 24×7 mental health helpline cited in BP108P?",
                    a: "Tele-MANAS (run by MoHFW, Government of India) is available 24×7 toll-free at 14416 or 1-800-891-4416.",
                },
            ]}
            references={[
                "Morgan, C.T. and King, R.A., Introduction to Psychology, McGraw-Hill.",
                "Taylor, S.E., Health Psychology, McGraw-Hill Education.",
                "Hargie, O., Skilled Interpersonal Communication, Routledge.",
                "Balzer-Riley, J., Communication in Nursing and Healthcare, Pearson.",
                "Weinman, J., Petrie, K.J., and Moss-Morris, R., The Psychology of Health and Illness, Routledge.",
            ]}
            seoDescription={SEO_DESC}
            keywords={[
                "BP108P practical file PDF",
                "healthcare psychology communication practical",
                "SPIKES protocol PDF",
                "SBAR handover pharmacy",
                "SOLER active listening",
                "Gibbs reflective cycle journal",
            ]}
            aboutTopics={[
                "BP108P Healthcare Psychology and Communication Skills",
                "Patient Counselling",
                "Clinical Communication Protocols",
                "PCI NEP 2020 B.Pharm Semester 1",
            ]}
            citations={["https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf"]}
        />
    );
}
