import Script from "next/script";

export function GoogleAdSense() {
    const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
    if (!client) return null;

    return (
        <Script
            id="google-adsense"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
        />
    );
}
