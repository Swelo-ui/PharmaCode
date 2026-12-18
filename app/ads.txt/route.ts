export async function GET() {
    const raw = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || "";
    const pubId = raw.replace(/^ca-/, "");

    const body = pubId
        ? `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`
        : "# Google AdSense not yet configured. Set NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX in environment variables.\n";

    return new Response(body, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
    });
}
