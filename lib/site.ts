export const SITE = {
    name: "PharmaCode",
    shortName: "PharmaCode — B.Pharm Notes & Syllabus",
    // Priority: custom domain > hardcoded fallback
    url: process.env.NEXT_PUBLIC_SITE_URL
        ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
        : "https://pharmacode.in",
    tagline: "Code • Cure • Care",
    description:
        "Explore the B.Pharm syllabus across eight semesters, selected notes and practical PDFs, interactive pharmacy tools and GPAT practice questions.",
    twitter: "@pharmacode",
    ogImage: "/og-image.png",
    locale: "en_IN",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pharmacode.bpharm",
    telegramUrl: "https://t.me/BpharmNotesPharmaCode",
    linkedInUrl: "https://www.linkedin.com/company/pharmacode-edu/",
} as const;

// Play Console exposes campaign as a breakdown, so use a stable placement label.
export function playStoreUrl(campaign: string): string {
    const url = new URL(SITE.playStoreUrl);
    const referrer = new URLSearchParams({
        utm_source: "pharmacode.in",
        utm_medium: "referral",
        utm_campaign: campaign,
    });
    url.searchParams.set("referrer", referrer.toString());
    return url.href;
}

export function absUrl(path: string): string {
    if (path.startsWith("http://") || path.startsWith("https://")) {
        return path;
    }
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
    imageSize?: { width: number; height: number };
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
                    width: params.imageSize?.width ?? 1200,
                    height: params.imageSize?.height ?? 630,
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
