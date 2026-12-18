import { SITE } from "@/lib/site";
import { SEMESTERS } from "@/lib/syllabus";
import { SEM1_PREVIEWS } from "@/lib/sem1-previews";

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export async function GET() {
    const sem1 = SEMESTERS.find((s) => s.num === 1);
    const baseUrl = SITE.url;

    const urlEntries = (sem1?.subjects ?? [])
        .filter((sub) => Boolean(SEM1_PREVIEWS[sub.code]))
        .map((sub) => {
            const preview = SEM1_PREVIEWS[sub.code];
            const pageUrl = `${baseUrl}/syllabus/semester-1/${sub.slug}/`;
            const imagesXml = preview.pages
                .map((p) => {
                    const imgLoc = `${baseUrl}${p.imageUrl}`;
                    const imgTitle = `${sub.code} ${sub.name} — ${p.topic}`;
                    const imgCaption = `B.Pharm Semester 1 ${sub.code} (${sub.name}) Unit I sample notes preview: ${p.topic}`;
                    return [
                        "    <image:image>",
                        `      <image:loc>${escapeXml(imgLoc)}</image:loc>`,
                        `      <image:title>${escapeXml(imgTitle)}</image:title>`,
                        `      <image:caption>${escapeXml(imgCaption)}</image:caption>`,
                        "    </image:image>",
                    ].join("\n");
                })
                .join("\n");

            return [
                "  <url>",
                `    <loc>${escapeXml(pageUrl)}</loc>`,
                imagesXml,
                "  </url>",
            ].join("\n");
        })
        .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
        },
    });
}
