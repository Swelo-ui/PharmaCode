export const SITE = {
    name: "PharmaCode",
    shortName: "PharmaCode — B.Pharm NEP 2020",
    // Priority: custom domain > hardcoded fallback
    url: process.env.NEXT_PUBLIC_SITE_URL
        ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
        : "https://pharmacode.in",
    tagline: "Code • Cure • Care",
    description:
        "Complete B.Pharm syllabus as per PCI NEP 2020 — all 8 semesters, unit-wise notes, Python & AI integration. Free study material for pharmacy students in India.",
    twitter: "@pharmacode",
    ogImage: "/og-image.png",
    locale: "en_IN",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pharmacode.bpharm",
} as const;

export function absUrl(path: string): string {
    const base = SITE.url.replace(/\/$/, "");
    const p = path.startsWith("/") ? path : `/${path}`;
    return `${base}${p}`;
}

export function buildSocialMetadata(params: {
    title: string;
    description: string;
    path: string;
    imagePath?: string;
    imageAlt?: string;
    type?: "website" | "article";
}) {
    const url = absUrl(params.path);
    const imageUrl = params.imagePath?.startsWith("http")
        ? params.imagePath
        : absUrl(params.imagePath || SITE.ogImage);
    const alt = params.imageAlt || params.title;

    return {
        openGraph: {
            type: params.type || ("website" as const),
            siteName: SITE.name,
            locale: SITE.locale,
            url,
            title: params.title,
            description: params.description,
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt,
                },
            ],
        },
        twitter: {
            card: "summary_large_image" as const,
            site: SITE.twitter,
            title: params.title,
            description: params.description,
            images: [imageUrl],
        },
    };
}
