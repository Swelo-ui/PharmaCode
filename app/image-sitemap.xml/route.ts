import { SITE } from "@/lib/site";
import { SEMESTERS } from "@/lib/syllabus";
import { getSubjectPreview } from "@/lib/sem2-previews";

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export async function GET() {
    const baseUrl = SITE.url;

    const urlEntries = SEMESTERS.filter((s) => s.num === 1 || s.num === 2)
        .flatMap((sem) =>
            sem.subjects
                .map((sub) => ({ sem, sub, preview: getSubjectPreview(sem.num, sub.code) }))
                .filter((entry): entry is { sem: typeof sem; sub: typeof sem.subjects[number]; preview: NonNullable<ReturnType<typeof getSubjectPreview>> } => Boolean(entry.preview))
        )
        .map(({ sem, sub, preview }) => {
            const pageUrl = `${baseUrl}/syllabus/semester-${sem.num}/${sub.slug}/`;
            const imagesXml = preview.pages
                .map((p) => {
                    const imgLoc = `${baseUrl}${p.imageUrl}`;
                    const imgTitle = `Free B.Pharm Sem ${sem.num} Notes: ${sub.name} (${sub.code}) — ${p.topic}`;
                    const imgCaption = `B.Pharm Semester ${sem.num} ${sub.name} (${sub.code}) handwritten notes PDF preview: ${p.topic} (PCI NEP 2020 new syllabus)`;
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
