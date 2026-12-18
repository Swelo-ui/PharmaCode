"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";

const GA_MEASUREMENT_ID =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-7RSRFVD3T9";

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

function RouteChangeTracker({ measurementId }: { measurementId: string }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        if (typeof window.gtag !== "function") return;

        const query = searchParams?.toString();
        const pagePath = query ? `${pathname}?${query}` : pathname;
        window.gtag("config", measurementId, {
            page_path: pagePath,
        });
    }, [pathname, searchParams, measurementId]);

    return null;
}

/**
 * Loads Google Analytics 4 (gtag.js) in production and tracks Next.js App Router
 * client-side route transitions without double-counting the initial page load.
 */
export function GoogleAnalytics() {
    if (process.env.NODE_ENV !== "production" || !GA_MEASUREMENT_ID) {
        return null;
    }

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_MEASUREMENT_ID}', {
                        page_path: window.location.pathname
                    });
                `}
            </Script>
            <Suspense fallback={null}>
                <RouteChangeTracker measurementId={GA_MEASUREMENT_ID} />
            </Suspense>
        </>
    );
}
