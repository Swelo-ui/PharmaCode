const DEFAULT_ADSENSE_CLIENT = "ca-pub-4586974769522828";

export async function GET() {
    const raw = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || DEFAULT_ADSENSE_CLIENT;
    const pubId = raw.replace(/^ca-/, "");

    const body = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;

    return new Response(body, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
    });
}
