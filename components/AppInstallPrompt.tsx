"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { X, QrCode, ExternalLink, ShieldCheck } from "lucide-react";
import { GooglePlayIcon } from "@/components/GooglePlayIcon";
import { playStoreUrl } from "@/lib/site";

const DISMISS_KEY = "pharmacode_app_prompt_dismissed_at";
const DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const MOBILE_SCROLL_TRIGGER_PX = 260;
const DESKTOP_SCROLL_TRIGGER_PX = 340;

const HIDDEN_ROUTE_PREFIXES = ["/admin", "/login", "/signup", "/register"];

function isDismissedRecently(): boolean {
    try {
        const raw = window.localStorage.getItem(DISMISS_KEY);
        if (!raw) return false;
        const ts = Number(raw);
        if (!Number.isFinite(ts)) return false;
        return Date.now() - ts < DISMISS_TTL_MS;
    } catch {
        return false;
    }
}

function saveDismissal(): void {
    try {
        window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
        // Ignore storage errors (private mode / quota)
    }
}

export function AppInstallPrompt() {
    const pathname = usePathname();
    const [dismissed, setDismissed] = useState(true);
    const [scrolledMobile, setScrolledMobile] = useState(false);
    const [scrolledDesktop, setScrolledDesktop] = useState(false);
    const [qrOpen, setQrOpen] = useState(false);
    const [hasReadingDock, setHasReadingDock] = useState(false);

    const hiddenRoute = HIDDEN_ROUTE_PREFIXES.some((prefix) =>
        pathname?.startsWith(prefix)
    );

    useEffect(() => {
        if (hiddenRoute) return;
        if (isDismissedRecently()) return;

        setDismissed(false);

        let ticking = false;
        const updateScroll = () => {
            const y = window.scrollY;
            setScrolledMobile(y > MOBILE_SCROLL_TRIGGER_PX);
            setScrolledDesktop(y > DESKTOP_SCROLL_TRIGGER_PX);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateScroll);
            }
        };

        updateScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [hiddenRoute]);

    useEffect(() => {
        if (hiddenRoute) return;
        const checkDock = () => {
            setHasReadingDock(Boolean(document.querySelector('[data-reading-dock="true"]')));
        };
        checkDock();
        const observer = new MutationObserver(checkDock);
        observer.observe(document.body, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [hiddenRoute, pathname]);

    useEffect(() => {
        if (!qrOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setQrOpen(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [qrOpen]);

    if (hiddenRoute || dismissed) return null;

    const handleDismiss = () => {
        saveDismissal();
        setQrOpen(false);
        setDismissed(true);
    };

    const mobileVisible = scrolledMobile;
    const desktopVisible = scrolledDesktop;

    return (
        <>
            {/* ── Mobile (Android): Dismissible Slim Sticky Bottom Bar ── */}
            <aside
                aria-label="Download PharmaCode Android App"
                aria-hidden={!mobileVisible}
                className={`lg:hidden fixed left-2.5 right-2.5 z-30 mx-auto max-w-[460px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    hasReadingDock ? "bottom-[96px]" : "bottom-2.5"
                } ${
                    mobileVisible
                        ? "translate-y-0 opacity-100 pointer-events-auto"
                        : "translate-y-[120%] opacity-0 pointer-events-none"
                }`}
            >
                <div
                    data-app-prompt-surface="mobile"
                    className="flex items-center gap-2.5 rounded-[16px] border border-[#93C5FD]/30 bg-gradient-to-r from-[#0F1D5C]/95 via-[#1A2B6B]/95 to-[#243B8A]/95 px-2.5 py-2 text-white shadow-[0_12px_32px_rgba(15,29,92,0.42)] backdrop-blur-md"
                >
                    <div className="shrink-0 w-9 h-9 rounded-[10px] shadow-sm overflow-hidden ring-1 ring-white/25">
                        <Image
                            src="/images/pharmacode-app-icon.webp"
                            alt="PharmaCode Android App icon"
                            width={36}
                            height={36}
                            sizes="36px"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="min-w-0 flex-1 leading-tight">
                        <p className="font-display text-[13px] font-extrabold text-white truncate">
                            PharmaCode App
                        </p>
                        <p className="font-sans text-[11px] text-[#E0E7FF] truncate">
                            Free PDFs &amp; AI Tutor
                        </p>
                    </div>

                    <a
                        href={playStoreUrl("mobile_sticky_bar")}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={mobileVisible ? 0 : -1}
                        className="shrink-0 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[11px] bg-white px-3 py-1.5 font-sans text-[12px] font-extrabold text-[#0F1D5C] shadow-sm transition-transform duration-150 hover:bg-[#EEF2FF] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    >
                        <GooglePlayIcon className="w-4 h-4 shrink-0" />
                        <span>Get App</span>
                    </a>

                    <button
                        type="button"
                        onClick={handleDismiss}
                        tabIndex={mobileVisible ? 0 : -1}
                        aria-label="Dismiss app download banner"
                        className="-mr-1 shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-[#C7D2FE] transition-colors hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    >
                        <X size={16} strokeWidth={2.5} aria-hidden="true" />
                    </button>
                </div>
            </aside>

            {/* ── Desktop (PC): Compact Floating Pill + Expandable QR Card ── */}
            <aside
                aria-label="Scan QR code to download PharmaCode Android App"
                aria-hidden={!desktopVisible}
                className={`hidden lg:flex fixed right-5 z-30 flex-col items-end gap-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    hasReadingDock ? "bottom-[96px]" : "bottom-5"
                } ${
                    desktopVisible
                        ? "translate-y-0 opacity-100 pointer-events-auto"
                        : "translate-y-6 opacity-0 pointer-events-none"
                }`}
            >
                {/* Expandable QR Popover Card */}
                {qrOpen && (
                    <div
                        role="dialog"
                        aria-label="PharmaCode Google Play QR Code"
                        className="w-[260px] rounded-[20px] border border-[#C7D7FE] bg-white p-4 text-[#0F1D5C] shadow-[0_20px_50px_rgba(15,29,92,0.18)] animate-qr-pop motion-reduce:animate-none"
                    >
                        <div className="flex items-start justify-between gap-2 mb-3">
                            <div>
                                <p className="font-display text-[14.5px] font-black leading-tight text-[#0F1D5C]">
                                    Get PharmaCode App
                                </p>
                                <p className="font-sans text-[11.5px] text-[#50658A] mt-0.5">
                                    Scan with phone camera
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setQrOpen(false)}
                                aria-label="Close QR code card"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-[#50658A] transition-colors hover:bg-[#F0F4FF] hover:text-[#0F1D5C]"
                            >
                                <X size={16} strokeWidth={2.5} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-2.5 flex items-center justify-center shadow-inner">
                            <Image
                                src="/images/pharmacode-playstore-qr.svg"
                                alt="QR code with Google Play icon to download PharmaCode Android App"
                                width={184}
                                height={184}
                                unoptimized
                                className="w-[184px] h-[184px] block rounded-[8px]"
                            />
                        </div>

                        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#059669]">
                            <ShieldCheck size={13} strokeWidth={2.4} aria-hidden="true" />
                            <span>Official Google Play App · Free</span>
                        </div>

                        <a
                            href={playStoreUrl("desktop_qr_btn")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-[12px] bg-[#0F1D5C] px-3.5 py-2 font-sans text-[12.5px] font-bold text-white shadow-sm transition-all hover:bg-[#1A2B6B] active:scale-[0.98]"
                        >
                            <GooglePlayIcon className="w-4 h-4 shrink-0" />
                            <span>Open on Google Play</span>
                            <ExternalLink size={13} strokeWidth={2.2} aria-hidden="true" />
                        </a>
                    </div>
                )}

                {/* Compact Collapsed Pill */}
                <div
                    data-app-prompt-surface="desktop"
                    className="flex items-center rounded-full border border-[#93C5FD]/30 bg-gradient-to-r from-[#0F1D5C] to-[#1A2B6B] p-1 text-white shadow-[0_10px_28px_rgba(15,29,92,0.28)]"
                >
                    <button
                        type="button"
                        onClick={() => setQrOpen((v) => !v)}
                        aria-expanded={qrOpen}
                        aria-label={qrOpen ? "Hide app QR code" : "Show QR code to get PharmaCode Android App"}
                        tabIndex={desktopVisible ? 0 : -1}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full pl-3 pr-3.5 py-1.5 font-sans text-[12.5px] font-bold text-white transition-colors hover:bg-white/10 active:scale-[0.98]"
                    >
                        <GooglePlayIcon className="w-4 h-4 shrink-0" />
                        <span>Get Android App</span>
                        <QrCode size={15} strokeWidth={2.2} className="text-[#93C5FD]" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        onClick={handleDismiss}
                        tabIndex={desktopVisible ? 0 : -1}
                        aria-label="Hide Android app prompt for 7 days"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#C7D2FE] transition-colors hover:bg-white/10 hover:text-white active:scale-95"
                    >
                        <X size={14} strokeWidth={2.5} aria-hidden="true" />
                    </button>
                </div>
            </aside>
        </>
    );
}
