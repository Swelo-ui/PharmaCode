import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

export interface GuideHeroFeature {
    icon: LucideIcon;
    label: string;
    color?: string;
}

export interface GuideHeroCta {
    label: string;
    href: string;
    external?: boolean;
}

export interface GuideTocItem {
    id: string;
    label: string;
}

interface GuideHeroProps {
    breadcrumbs: { name: string; href: string }[];
    gradient: string;
    orbColorA: string;
    orbColorB: string;
    badgeLabel: string;
    badgeIcon: LucideIcon;
    titleLine1: string;
    titleHighlight: string;
    titleHighlightColor: string;
    titleLine3?: string;
    summary: string;
    metaLine: string;
    features: GuideHeroFeature[];
    primaryCta: GuideHeroCta;
    secondaryCta?: GuideHeroCta;
    toc?: GuideTocItem[];
}

export function GuideHero({
    breadcrumbs,
    gradient,
    orbColorA,
    orbColorB,
    badgeLabel,
    badgeIcon: BadgeIcon,
    titleLine1,
    titleHighlight,
    titleHighlightColor,
    titleLine3,
    summary,
    metaLine,
    features,
    primaryCta,
    secondaryCta,
    toc,
}: GuideHeroProps) {
    return (
        <>
            <section
                className="relative w-full overflow-hidden"
                style={{ background: gradient }}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-90px] right-[-70px] h-[280px] w-[280px] rounded-full opacity-15"
                    style={{
                        background: `radial-gradient(circle, ${orbColorA}, transparent 70%)`,
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[-110px] left-[-90px] h-[320px] w-[320px] rounded-full opacity-15"
                    style={{
                        background: `radial-gradient(circle, ${orbColorB}, transparent 70%)`,
                    }}
                />

                <div className="relative z-10 mx-auto max-w-[960px] px-4 sm:px-8 pt-6 pb-10 sm:pt-10 sm:pb-14">
                    <div className="mb-4">
                        <Breadcrumb items={breadcrumbs} variant="light" />
                    </div>

                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white/95 backdrop-blur-sm">
                        <BadgeIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>{badgeLabel}</span>
                    </div>

                    <h1 className="font-display text-[26px] sm:text-[34px] md:text-[40px] font-black leading-[1.18] text-white mb-4">
                        {titleLine1}
                        <br />
                        <span style={{ color: titleHighlightColor }}>{titleHighlight}</span>
                        {titleLine3 ? (
                            <>
                                <br />
                                <span className="text-white/95">{titleLine3}</span>
                            </>
                        ) : null}
                    </h1>

                    <p className="article-summary font-sans text-[14.5px] sm:text-[16px] leading-[1.7] text-white/85 max-w-[660px] mb-3">
                        {summary}
                    </p>

                    <p className="font-sans text-[12px] text-white/70 mb-6">{metaLine}</p>

                    <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-7">
                        {features.map((f) => (
                            <div
                                key={f.label}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-sm"
                            >
                                <f.icon
                                    className="h-3.5 w-3.5 shrink-0"
                                    style={{ color: f.color ?? "#93C5FD" }}
                                />
                                <span className="font-sans text-[11.5px] sm:text-[12px] font-bold text-white/95">
                                    {f.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        {primaryCta.external ? (
                            <a
                                href={primaryCta.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 font-display text-[14px] font-extrabold text-[#1A2B6B] shadow-md transition-transform hover:-translate-y-0.5"
                            >
                                {primaryCta.label}
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </a>
                        ) : (
                            <Link
                                href={primaryCta.href}
                                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 font-display text-[14px] font-extrabold text-[#1A2B6B] shadow-md transition-transform hover:-translate-y-0.5"
                            >
                                {primaryCta.label}
                                <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                        )}

                        {secondaryCta ? (
                            secondaryCta.external ? (
                                <a
                                    href={secondaryCta.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 font-display text-[14px] font-bold text-white transition-colors hover:bg-white/20"
                                >
                                    {secondaryCta.label}
                                </a>
                            ) : (
                                <Link
                                    href={secondaryCta.href}
                                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 font-display text-[14px] font-bold text-white transition-colors hover:bg-white/20"
                                >
                                    {secondaryCta.label}
                                </Link>
                            )
                        ) : null}
                    </div>
                </div>
            </section>

            {toc && toc.length > 0 ? (
                <nav
                    aria-label="Quick navigation"
                    className="w-full border-b border-[#DDE6FF] bg-white/95 backdrop-blur-sm"
                >
                    <div className="mx-auto max-w-[960px] px-4 sm:px-8 py-3 overflow-x-auto">
                        <div className="flex items-center gap-2 min-w-max">
                            <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#6B7FA3] mr-1">
                                Jump to:
                            </span>
                            {toc.map((item) => (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    className="inline-flex min-h-[36px] items-center rounded-full border border-[#DDE6FF] bg-[#F0F4FF] px-3 py-1 font-sans text-[12px] font-semibold text-[#1A2B6B] transition-colors hover:border-[#4C6EF5] hover:bg-[#E0E7FF]"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </nav>
            ) : null}
        </>
    );
}
