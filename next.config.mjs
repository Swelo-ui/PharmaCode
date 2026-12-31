/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    trailingSlash: true,
    poweredByHeader: false,
    compress: true,
    experimental: {
        serverComponentsExternalPackages: ["argon2"],
    },
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 31536000,
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    },
    async redirects() {
        return [
            {
                source: "/privacy-policy.html",
                destination: "/privacy-policy/",
                permanent: true,
            },
            {
                source: "/terms.html",
                destination: "/terms/",
                permanent: true,
            },
            {
                source: "/pdfs/:path*.pdf",
                destination: "https://cdn.pharmacode.in/pdfs/:path*.pdf",
                permanent: true,
            },
        ];
    },
    async rewrites() {
        return [
            {
                source: "/pc-master-88/",
                destination: "/pc-portal-88/",
            },
        ];
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    {
                        key: "X-Frame-Options",
                        value: "SAMEORIGIN",
                    },
                    {
                        key: "X-Content-Type-Options",
                        value: "nosniff",
                    },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=()",
                    },
                    {
                        key: "Strict-Transport-Security",
                        value: "max-age=63072000; includeSubDomains; preload",
                    },
                    {
                        key: "Content-Security-Policy",
                        value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://vercel.live https://www.googletagmanager.com https://pagead2.googlesyndication.com https://partner.googleadservices.com https://adservice.google.com https://www.googletagservices.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https:; frame-src 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none';",
                    },
                ],
            },
            {
                source: "/pc-portal-88/:path*",
                headers: [
                    {
                        key: "X-Robots-Tag",
                        value: "noindex, nofollow",
                    },
                ],
            },
            {
                source: "/pc-master-88/:path*",
                headers: [
                    {
                        key: "X-Robots-Tag",
                        value: "noindex, nofollow",
                    },
                ],
            },
            {
                source: "/blog/pv-kit/:path*",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                source: "/:path*.jpeg",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                source: "/:path*.png",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                source: "/:path*.webp",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                source: "/notes-preview/:path*",
                headers: [
                    {
                        key: "X-Robots-Tag",
                        value: "all",
                    },
                ],
            },
            {
                source: "/pdfs/:path*.pdf",
                headers: [
                    {
                        key: "Content-Type",
                        value: "application/pdf",
                    },
                    {
                        key: "Content-Disposition",
                        value: "inline",
                    },
                    {
                        key: "X-Robots-Tag",
                        value: "index, follow, max-snippet:-1",
                    },
                    {
                        key: "Cache-Control",
                        value: "public, max-age=604800, stale-while-revalidate=86400",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
