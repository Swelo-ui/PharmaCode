"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { createGesture } from "@/lib/lotusGesture";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { clsx } from "@/lib/format";
import { SITE } from "@/lib/site";
import { Home, BookOpen, FileText, PenLine, Download, Smartphone, Search, X, Menu, Send, Award, Calculator } from "lucide-react";

const Palette = dynamic(() => import("@/app/search/Palette"), { ssr: false });
const LotusBlessing = dynamic(() => import("./LotusBlessing"), { ssr: false });

const NAV_ITEMS = [
    { href: "/", label: "Home", icon: Home },
    { href: "/syllabus/", label: "Syllabus", icon: BookOpen },
    { href: "/notes/", label: "Notes", icon: FileText },
    { href: "/gpat-mock/", label: "GPAT Mock", icon: Award },
    { href: "/tools/", label: "Tools", icon: Calculator },
    { href: "/blog/", label: "Blog", icon: PenLine },
];

export function Navbar() {
    const pathname = usePathname() || "/";
    const [menuOpen, setMenuOpen] = useState(false);
    const [showLotus, setShowLotus] = useState(false);
    const [registerTap] = useState(createGesture);
    const [scrolled, setScrolled] = useState(false);

    const [searchOpen, setSearchOpen] = useState(false);
    const links = useRef<HTMLDivElement>(null);
    const indicator = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const shortcut = (event: KeyboardEvent) => {
            if (!(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== "k" || event.isComposing) return;
            event.preventDefault();
            if (event.repeat) return;
            setMenuOpen(false);
            setSearchOpen(value => !value);
        };
        window.addEventListener("keydown", shortcut);
        return () => window.removeEventListener("keydown", shortcut);
    }, []);

    useEffect(() => {
        const bar = links.current!;
        const line = indicator.current!;
        const update = () => {
            const active = bar.querySelector<HTMLElement>('[aria-current="page"]');
            line.style.width = `${active?.offsetWidth ?? 0}px`;
            line.style.transform = `translateX(${active?.offsetLeft ?? 0}px)`;
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(bar);
        return () => observer.disconnect();
    }, [pathname]);

    /* Scroll shadow */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 4);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* Close drawer on route change */
    useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);

    const toggleRef = useRef<HTMLButtonElement>(null);
    /* Escape key */
    useEffect(() => {
        if (!menuOpen) return;
        const h = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
                toggleRef.current?.focus({ preventScroll: true });
            }
        };
        window.addEventListener("keydown", h);
        return () => window.removeEventListener("keydown", h);
    }, [menuOpen]);

    // Keep the sticky header anchored to the viewport, not a scrolling body.
    useEffect(() => {
        if (!menuOpen) return;
        const root = document.documentElement;
        const previous = root.style.overflow;
        root.style.overflow = "hidden";
        const desktop = window.matchMedia("(min-width: 1024px)");
        const close = () => setMenuOpen(false);
        desktop.addEventListener("change", close);
        return () => {
            root.style.overflow = previous;
            desktop.removeEventListener("change", close);
        };
    }, [menuOpen]);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href.slice(0, -1) || pathname.startsWith(href);

    return (
        <>
            {/* ── NAV BAR ──────────────────────────────────────── */}
            <nav
                className={clsx(
                    "sticky top-0 z-50 flex h-[68px] items-center justify-between px-5 sm:px-7 motion-safe:transition-all duration-300",
                    scrolled
                        ? "bg-white border-b border-[#E0E8FF] shadow-sm"
                        : "bg-white border-b border-[#E0E8FF]",
                )}
                style={{ backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)" }}
            >
                {/* Brand */}
                <Link
                    href="/"
                    className="btn-press flex items-center gap-0 shrink-0 min-w-0 touch-manipulation select-none"
                    onClick={event => {
                        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        if (registerTap(performance.now())) {
                            event.preventDefault();
                            setShowLotus(true);
                        }
                    }}
                    aria-label="PharmaCode home"
                >
                    <Image
                        src="/nav-icon.png"
                        alt="PharmaCode logo"
                        width={60}
                        height={60}
                        sizes="(max-width: 640px) 48px, 60px"
                        className="object-contain w-[48px] h-[48px] sm:w-[58px] sm:h-[58px] shrink-0 scale-110 -mr-1.5 sm:-mr-2"
                        priority
                    />
                    <div className="flex flex-col justify-center">
                        <span className="font-display text-[17px] sm:text-[22px] font-black leading-none tracking-tight whitespace-nowrap">
                            <span className="text-primary">Pharma</span>
                            <span className="text-[#3B5BDB]">Code</span>
                        </span>
                        <div className="flex items-center gap-1.5 sm:gap-2 mt-[3px]">
                            {(["Code", "Cure", "Care"] as const).map((w, i) => (
                                <span
                                    key={w}
                                    className="font-sans text-[9.5px] sm:text-[11px] font-extrabold leading-none whitespace-nowrap"
                                    style={{ color: ["#3B5BDB", "#047857", "#BE123C"][i] }}
                                >
                                    • {w}
                                </span>
                            ))}
                        </div>
                    </div>
                </Link>

                {/* Desktop links */}
                <div ref={links} className="relative hidden lg:flex items-center gap-0.5">
                    <span aria-hidden="true" ref={indicator} className="absolute bottom-0 left-0 h-0.5 rounded-full bg-secondary motion-safe:transition-[transform,width] motion-safe:duration-300" />
                    {NAV_ITEMS.map(({ href, label }) => {
                        const active = isActive(href);
                        return (
                            <Link
                                key={href}
                                aria-current={isActive(href) ? "page" : undefined}
                                href={href}
                                className={clsx(
                                    "rounded-[9px] px-[13px] min-h-[44px] py-2 text-[13px] motion-safe:transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap",
                                    active
                                        ? "bg-[#EEF2FF] font-bold text-[#3B5BDB]"
                                        : "font-semibold text-[#475569] hover:bg-[#F4F6FF] hover:text-primary",
                                )}
                            >
                                {label}
                                {href === "/gpat-mock/" && (
                                    <span className="rounded-full bg-[#10B981]/15 text-[#047857] px-1.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide leading-none">
                                        CBT
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                    <Link
                        href="/search/"
                        prefetch={false}
                        aria-haspopup="dialog"
                        aria-keyshortcuts="Control+k Meta+k"
                        onClick={event => {
                            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                            event.preventDefault();
                            setMenuOpen(false);
                            setSearchOpen(true);
                        }}
                        aria-label="Search PharmaCode"
                        title="Search PharmaCode (Ctrl or Cmd + K)"
                        className="ml-1 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] text-[#475569] transition-colors hover:bg-[#F4F6FF] hover:text-primary"
                    >
                        <Search size={17} strokeWidth={2.2} />
                        <kbd className="ml-2 hidden text-xs xl:inline">Ctrl K</kbd>
                    </Link>
                    <Link
                        href="/notes/"
                        className="btn-press ml-2 flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[#DDE6FF] bg-[#F0F4FF] px-3.5 py-2 text-[13px] font-bold text-primary motion-safe:transition-all duration-200 hover:bg-[#E0E8FF] active:scale-95"
                    >
                        <Download size={14} strokeWidth={2.5} />
                        Notes
                    </Link>
                    <a
                        href={SITE.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press ml-1.5 flex min-h-[44px] items-center gap-1.5 rounded-[10px] bg-primary px-4 py-2 text-[13px] font-bold text-white motion-safe:transition-all duration-200 hover:bg-[#16245A] hover:shadow-md active:scale-95"
                    >
                        <Smartphone size={14} strokeWidth={2.5} />
                        Get App
                    </a>
                </div>

                {/* Mobile controls */}
                <div className="flex lg:hidden items-center gap-2">
                    <Link
                        href="/search/"
                        prefetch={false}
                        aria-haspopup="dialog"
                        aria-keyshortcuts="Control+k Meta+k"
                        onClick={event => {
                            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                            event.preventDefault();
                            setMenuOpen(false);
                            setSearchOpen(true);
                        }}
                        aria-label="Search PharmaCode"
                        className="flex items-center justify-center w-11 h-11 rounded-[10px] text-[#50658A] hover:bg-[#EEF2FF] hover:text-primary transition-colors"
                    >
                        <Search size={19} strokeWidth={2.2} />
                    </Link>
                    {/* Hamburger — animated X ↔ Menu */}
                    <button
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        ref={toggleRef}
                        aria-controls="mobile-navigation"
                        className="btn-press flex items-center justify-center w-11 h-11 rounded-[10px] transition-colors duration-200 hover:bg-[#EEF2FF] active:bg-[#E0E8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6EF5]"
                    >
                        <span className={clsx("motion-safe:transition-all duration-200", menuOpen ? "rotate-90 opacity-0 absolute" : "rotate-0 opacity-100")}>
                            <Menu size={20} strokeWidth={2} className="text-primary" />
                        </span>
                        <span className={clsx("motion-safe:transition-all duration-200", menuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0 absolute")}>
                            <X size={20} strokeWidth={2} className="text-primary" />
                        </span>
                    </button>
                </div>
            </nav>

            {/* ── MOBILE DRAWER ────────────────────────────────── */}
            {/* Backdrop */}
            <div
                className={clsx(
                    "fixed inset-x-0 bottom-0 top-[68px] z-40 lg:hidden motion-safe:transition-all duration-300",
                    menuOpen ? "bg-black/30 pointer-events-auto" : "bg-transparent pointer-events-none",
                )}
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
            />

            <div id="mobile-navigation" aria-hidden={!menuOpen}
                style={{ visibility: menuOpen ? "visible" : "hidden", transform: menuOpen ? "none" : "translateY(-12px)", opacity: menuOpen ? 1 : 0 }}
                className="motion-safe:transition-[opacity,transform,visibility] motion-safe:duration-200 fixed top-[68px] right-0 z-40 w-full max-w-[420px] max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain lg:hidden bg-white border-b border-[#E0E8FF] shadow-xl sm:rounded-bl-2xl"
                onClick={(event) => {
                    if (event.target instanceof Element && event.target.closest("a")) setMenuOpen(false);
                }}
            >
                <div className="px-4 py-3 flex flex-col gap-2 pb-[max(12px,env(safe-area-inset-bottom))]">
                    {NAV_ITEMS.map(({ href, label, icon: Icon }, i) => (
                        <Link
                            key={href}
                                aria-current={isActive(href) ? "page" : undefined}
                            href={href}
                            className={clsx(
                                "flex items-center gap-3 px-4 py-3.5 rounded-[12px] text-[15px] font-sans motion-safe:transition-all duration-150 active:scale-[0.98]",
                                isActive(href)
                                    ? "font-bold bg-[#EEF2FF] text-[#3B5BDB]"
                                    : "font-medium text-primary active:bg-[#F4F6FF]",
                            )}
                            style={{ transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" }}
                        >
                            <span
                                className="flex h-8 w-8 items-center justify-center rounded-[8px]"
                                style={{ background: isActive(href) ? "#DDE8FF" : "#F4F6FF" }}
                            >
                                <Icon size={16} strokeWidth={2} />
                            </span>
                            {label}
                            {href === "/gpat-mock/" && (
                                <span className="rounded-full bg-[#10B981]/15 text-[#047857] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide">
                                    CBT
                                </span>
                            )}
                            {isActive(href) && (
                                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-secondary" />
                            )}
                        </Link>
                    ))}

                    {/* Mobile CTAs */}
                    <div className="mt-2 flex flex-col gap-2">
                        <a
                            href={SITE.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className="btn-press flex min-h-[44px] items-center justify-center gap-2 px-4 py-3 rounded-[12px] bg-primary text-white text-[14px] font-bold font-sans shadow-md active:scale-[0.97] transition-transform duration-150"
                        >
                            <Smartphone size={16} strokeWidth={2.5} />
                            Get Sem 1 Free Notes on Play Store
                        </a>
                        <Link
                            href="/notes/"
                            onClick={() => setMenuOpen(false)}
                            className="btn-press flex min-h-[44px] items-center justify-center gap-2 px-4 py-3 rounded-[12px] border border-[#DDE6FF] bg-[#F0F4FF] text-primary text-[14px] font-bold font-sans active:scale-[0.97] transition-transform duration-150"
                        >
                            <Download size={16} strokeWidth={2.5} />
                            Browse Free Notes
                        </Link>
                        <a
                            href={SITE.telegramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className="btn-press flex min-h-[44px] items-center justify-center gap-2 px-4 py-3 rounded-[12px] bg-[#0369A1] text-white text-[14px] font-bold font-sans shadow-sm active:scale-[0.97] transition-transform duration-150"
                        >
                            <Send size={16} strokeWidth={2.5} />
                            Join Telegram Channel
                        </a>
                    </div>
                </div>
            </div>
            {searchOpen && <Palette dismiss={() => setSearchOpen(false)} />}
            {showLotus && <LotusBlessing onDismiss={() => setShowLotus(false)} />}
        </>
    );
}
