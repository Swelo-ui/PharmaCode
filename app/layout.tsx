import type { Metadata, Viewport } from "next";
import { Nunito, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppInstallPrompt } from "@/components/AppInstallPrompt";
import { CopyToast } from "@/components/CopyToast";
import { SITE, absUrl } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const nunito = Nunito({
    subsets: ["latin"],
    weight: ["600", "700", "800", "900"],
    variable: "--font-nunito",
    display: "swap",
});

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-dm-sans",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-jetbrains-mono",
    display: "swap",
});


export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: {
        // Google SERP mein ye dikhega — "PharmaCode" clearly branding ke saath
        default: "B.Pharm Syllabus, Study Notes & GPAT Practice | PharmaCode",
        template: `%s | PharmaCode`,
    },
    description: SITE.description,
    applicationName: "PharmaCode",
    keywords: [
        // Primary high-volume student search keywords
        "B.Pharm notes",
        "B Pharmacy notes",
        "B.Pharm notes PDF free download",
        "B.Pharm notes free download",
        "B.Pharm syllabus",
        "B.Pharm syllabus PCI",
        "pharmacy notes PDF",
        "B.Pharm 1st semester notes PDF",
        "B.Pharm 1st year notes",
        "B.Pharm 2nd year notes",
        "B.Pharm 3rd year notes",
        "B.Pharm 4th year notes",
        "B.Pharm all semester notes PDF",
        "PharmaCode notes",
        // New 2026 PCI / NEP curriculum keywords
        "B.Pharm new syllabus 2026",
        "PCI NEP 2020 syllabus",
        "B.Pharm syllabus NEP 2020",
        "B.Pharm all semester syllabus",
        "pharmacy student India free notes",
        // Subject codes
        "BP101T Python programming pharmacy",
        "BP104T human anatomy physiology",
        "BP202T biochemistry B.Pharm",
        "BP301T machine learning pharmacy",
        "BP402T medicinal chemistry",
        "BP503T innovation startup pharmacy",
        "BP604T AI pharmaceutical sciences",
        "BP602T biopharmaceutics pharmacokinetics",
        "BP705T pharmacovigilance",
        "BP801T AI ethics pharmacy",
        // Exam & career
        "GPAT preparation notes",
        "unit wise pharmacy notes India",
        "free pharmacy study material",
    ],
    authors: [{ name: "PharmaCode Team" }],
    creator: "PharmaCode",
    publisher: "PharmaCode",
    /* ── Favicon — Official PharmaCode App Icon (Google SERP & PWA) ── */
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "48x48" },
            { url: "/favicon.png", type: "image/png", sizes: "48x48" },
            { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
            { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
            { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
        ],
        apple: [
            { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
        shortcut: "/favicon.ico",
        other: [
            { rel: "manifest", url: "/site.webmanifest" },
        ],
    },
    /* ── Open Graph — og-image.png (PharmaCode logo with text) Google Images mein dikhega ── */
    openGraph: {
        type: "website",
        siteName: "PharmaCode",
        locale: "en_IN",
        url: SITE.url,
        title: "PharmaCode — B.Pharm Syllabus, Study Notes & GPAT Practice",
        description: SITE.description,
        images: [
            {
                // og-image.png = PharmaCode full logo (text + mascot) — Google Images mein dikhega
                url: absUrl("/og-image.png"),
                width: 1200,
                height: 630,
                alt: "PharmaCode — B.Pharm Syllabus, Study Notes & GPAT Practice India",
                type: "image/png",
            },
        ],
    },
    /* ── Twitter / X ── */
    twitter: {
        card: "summary_large_image",
        site: "@pharmacode",
        title: "PharmaCode — B.Pharm Syllabus, Study Notes & GPAT Practice",
        description: SITE.description,
        images: [absUrl("/og-image.png")],
    },
    robots: {
        index: true,
        follow: true,
        nocache: false,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    alternates: {
        canonical: absUrl("/"),
        languages: {
            "en-IN": absUrl("/"),
        },
    },
    verification: {
        google: [
            "xFzbcs5yurwIMxwumKXtPidOA6OoKT9GQtwupO8PDVI",
            "aZ5x_9YWedBpduYAm0wydHsPkkgDT7iOXcB4pN5T_So"
        ],
    },
};

export const viewport: Viewport = {
    themeColor: "#1A2B6B",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en-IN" className={`${nunito.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
            <head>
                <meta name="google-adsense-account" content="ca-pub-4586974769522828" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(organizationSchema()),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(websiteSchema()),
                    }}
                />
            </head>
            <body className="font-sans min-h-screen bg-[#FAFBFF]">
                <Navbar />
                <main className="w-full mx-auto overflow-x-hidden">{children}</main>
                <Footer />
                <AppInstallPrompt />
                <CopyToast />
                <Analytics />
                <GoogleAnalytics />
                <Script
                    id="google-adsense"
                    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4586974769522828"
                    strategy="afterInteractive"
                    crossOrigin="anonymous"
                />
            </body>
        </html>
    );
}
