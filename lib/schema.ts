import type { Semester, Subject } from "./types";
import { SITE, absUrl } from "./site";

export interface BreadcrumbItem {
    name: string;
    href: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: absUrl(item.href),
        })),
    };
}

export function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "@id": absUrl("/#organization"),
        name: "PharmaCode",
        legalName: "PharmaCode",
        alternateName: ["PharmaCode", "Pharma Code", "PharmaCode India", "PharmaCode — B.Pharm NEP 2020"],
        url: SITE.url,
        logo: absUrl("/logo.png"),
        description: "Free B.Pharm study material, NEP 2020 syllabus, unit-wise notes and PDF downloads for pharmacy students in India.",
        disambiguatingDescription: "Indian B.Pharm NEP 2020 educational platform providing free unit-wise pharmacy notes and syllabus guides (distinct from the PharmaCode barcode standard).",
        sameAs: [
            "https://www.linkedin.com/company/pharmacode-edu/",
            "https://github.com/Swelo-ui",
            "https://x.com/pharmacode",
            SITE.playStoreUrl,
        ],
        knowsAbout: [
            "B.Pharm NEP 2020 Syllabus",
            "Pharmacy Education India",
            "PCI Approved Curriculum",
            "B.Pharm Notes PDF",
            "BP101T Basics of Python Programming for Pharmaceutical Sciences",
            "BP301T Introduction to Machine Learning in Pharmaceutical Sciences",
            "BP604T AI Applications in Pharmaceutical Sciences",
            "BP705T Pharmacovigilance",
            "BP707T Regulatory Affairs",
            "BP801T Ethical Considerations and Translational Applications of AI in Pharmacy",
            "GPAT 2027 Syllabus & Preparation",
            "B.Pharm Semester 1 to 8 Free Notes PDF",
        ],
    };
}

export function websiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": absUrl("/#website"),
        name: "PharmaCode",
        alternateName: ["PharmaCode", "Pharma Code", "PharmaCode India", "PharmaCode B.Pharm"],
        url: SITE.url,
        inLanguage: "en-IN",
        publisher: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode",
            logo: absUrl("/logo.png"),
        },
        potentialAction: {
            "@type": "SearchAction",
            target: {
                "@type": "EntryPoint",
                urlTemplate: `${SITE.url}/search/?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
        },
    };
}

export function webPageSpeakableSchema(
    path: string,
    cssSelectors: string[] = [".answer-block", ".faq-answer", "#nep-overview"],
    datePublished = "2026-05-01T00:00:00+05:30",
    dateModified = "2026-12-08T00:00:00+05:30"
) {
    return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": absUrl(path),
        url: absUrl(path),
        inLanguage: "en-IN",
        datePublished,
        dateModified,
        isPartOf: { "@id": absUrl("/#website") },
        publisher: { "@id": absUrl("/#organization") },
        author: {
            "@type": "Organization",
            name: "PharmaCode Team",
            url: absUrl("/about/"),
        },
        speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: cssSelectors,
        },
    };
}

export function semesterCourseSchema(sem: Semester) {
    return {
        "@context": "https://schema.org",
        "@type": "Course",
        name: `B.Pharm Semester ${sem.num} — NEP 2020 Syllabus`,
        description: `${sem.label}. Complete subject and unit breakdown for B.Pharm Semester ${sem.num} as per PCI NEP 2020 (${sem.credits} credits).`,
        provider: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: SITE.name,
            sameAs: SITE.url,
        },
        url: absUrl(`/syllabus/semester-${sem.num}/`),
        educationalLevel: "Undergraduate",
        courseCode: `BPHARM-S${sem.num}`,
        inLanguage: "en-IN",
        isAccessibleForFree: true,
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "INR",
            category: "Free",
        },
        teaches: sem.subjects.map(s => s.name),
    };
}

export function subjectCourseSchema(sem: Semester, sub: Subject) {
    return {
        "@context": "https://schema.org",
        "@type": "Course",
        name: `${sub.code}: ${sub.name}`,
        description: `${sub.name} — Semester ${sem.num} B.Pharm NEP 2020. Unit-wise syllabus, key topics and free PDF notes.`,
        provider: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: SITE.name,
            sameAs: SITE.url,
        },
        url: absUrl(`/syllabus/semester-${sem.num}/${sub.slug}/`),
        courseCode: sub.code,
        educationalLevel: "Undergraduate — B.Pharm",
        inLanguage: "en-IN",
        isAccessibleForFree: true,
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "INR",
            category: "Free",
        },
        numberOfCredits: sub.credits,
    };
}

/* ── FAQ Schema — Rich Snippets ke liye ── */
export function faqSchema(faqs: { q: string; a: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: {
                "@type": "Answer",
                text: a,
            },
        })),
    };
}

/* ── ItemList Schema — Notes & Semester pages ke liye ── */
export function itemListSchema(
    items: { name: string; url: string; position: number }[],
    name = "B.Pharm Notes PDF — All Semesters (PCI NEP 2020)",
    description = "Free B.Pharm unit-wise notes PDF for all 8 semesters as per PCI NEP 2020 syllabus."
) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        description,
        numberOfItems: items.length,
        itemListElement: items.map(({ name: itemName, url, position }) => ({
            "@type": "ListItem",
            position,
            name: itemName,
            url: absUrl(url),
        })),
    };
}

/* ── Article / TechArticle Schema — Blog & GEO ke liye ── */
export function articleSchema(params: {
    title: string;
    description: string;
    url: string;
    imageUrl: string;
    datePublished?: string;
    dateModified?: string;
    authorName?: string;
    reviewedBy?: string;
    citations?: string[];
    about?: string[];
    keywords?: string[];
}) {
    return {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: params.title,
        description: params.description,
        url: absUrl(params.url),
        image: absUrl(params.imageUrl),
        datePublished: params.datePublished || "2026-08-01",
        dateModified: params.dateModified || "2026-09-01",
        author: {
            "@type": "Organization",
            "@id": absUrl("/#organization"),
            name: params.authorName || "PharmaCode Academic Editorial Board",
            url: absUrl("/about/"),
        },
        ...(params.reviewedBy
            ? {
                  reviewedBy: {
                      "@type": "Organization",
                      "@id": absUrl("/#organization"),
                      name: params.reviewedBy,
                  },
              }
            : {}),
        ...(params.citations && params.citations.length > 0
            ? {
                  citation: params.citations,
                  isBasedOn: params.citations[0],
              }
            : {}),
        ...(params.about && params.about.length > 0
            ? {
                  about: params.about.map((name) => ({
                      "@type": "Thing",
                      name,
                  })),
              }
            : {}),
        ...(params.keywords && params.keywords.length > 0
            ? {
                  keywords: params.keywords.join(", "),
              }
            : {}),
        publisher: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode",
            logo: {
                "@type": "ImageObject",
                url: absUrl("/logo.png"),
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": absUrl(params.url),
        },
        speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", ".article-summary", ".answer-block"],
        },
        inLanguage: "en-IN",
    };
}
