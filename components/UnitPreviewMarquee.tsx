import Image from "next/image";
import { ArrowDown, Sparkles } from "lucide-react";

export interface UnitPreviewImage {
    src: string;
    pageNumber: number;
    width: number;
    height: number;
    topic: string;
    title: string;
    caption: string;
    alt: string;
}

interface UnitPreviewMarqueeProps {
    code: string;
    unitNum: number;
    totalPages: number;
    images: UnitPreviewImage[];
}

export function UnitPreviewMarquee({
    code,
    unitNum,
    totalPages,
    images,
}: UnitPreviewMarqueeProps) {
    if (!images.length) return null;

    // Two identical groups so translating the track by -50% creates a mathematically
    // seamless, never-ending infinite loop on any screen width (mobile to 4K).
    // Repeating the 5 images twice per half ensures each half is always wider than desktop viewport.
    const halfTrack = [...images, ...images];
    const renderCard = (img: UnitPreviewImage, key: string, isClone: boolean, idx: number) => (
        <a
            key={key}
            href="#pdf-reader-section"
            aria-hidden={isClone || undefined}
            tabIndex={isClone ? -1 : undefined}
            title={`Scroll to read ${code} Unit ${unitNum} PDF — ${img.topic}`}
            className="relative shrink-0 w-[148px] sm:w-[190px] rounded-xl overflow-hidden border border-[#CBD5E1]/90 bg-white shadow-sm hover:border-[#4C6EF5] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
        >
            {isClone ? (
                <span aria-hidden="true" className="block w-full bg-cover"
                    style={{ aspectRatio: `${img.width} / ${img.height}`, backgroundImage: `url("${img.src}")` }} />
            ) : (
                <Image
                    src={img.src}
                    alt={img.alt}
                    title={img.title}
                    width={img.width}
                    height={img.height}
                    sizes="(max-width: 640px) 148px, 190px"
                    loading={idx < 4 ? "eager" : "lazy"}
                    decoding="async"
                    unoptimized
                    className="w-full h-auto block"
                />
            )}
            <span className="block px-2 py-1.5 bg-[#FFFEFA] border-t border-[#E2E8F0] font-sans text-[10.5px] font-semibold text-[#1A2B6B] truncate">
                {img.topic}
            </span>
        </a>
    );

    return (
        <section
            aria-label={`${code} Unit ${unitNum} PDF page previews`}
            className="mb-6 -mx-4 sm:-mx-6 py-3.5 sm:py-4 overflow-hidden"
        >
            <div className="px-4 sm:px-6 mb-3 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1A2B6B] px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-white">
                        <Sparkles size={11} aria-hidden="true" />
                        PDF Preview
                    </span>
                    <span className="font-sans text-[12px] sm:text-[12.5px] font-semibold text-[#334155] truncate">
                        {code} Unit {unitNum} — {images.length} previews · {totalPages} pages
                    </span>
                </div>
                <a
                    href="#pdf-reader-section"
                    className="inline-flex items-center gap-1 rounded-full bg-[#FCE7F3] border border-[#F472B6] px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#9D174D] hover:bg-[#FBCFE8] transition-colors whitespace-nowrap"
                >
                    Tap any page for PDF
                    <ArrowDown size={11} aria-hidden="true" />
                </a>
            </div>

            {/* Borderless edge-to-edge infinite marquee with soft side fade */}
            <div
                className="relative overflow-hidden group"
                style={{
                    maskImage:
                        "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
                }}
            >
                <div className="flex w-max animate-unit-marquee group-hover:[animation-play-state:paused]">
                    <div className="flex shrink-0 gap-3 sm:gap-4 pr-3 sm:pr-4">
                        {halfTrack.map((img, i) =>
                            renderCard(img, `a-${img.src}-${i}`, i >= images.length, i)
                        )}
                    </div>
                    <div className="flex shrink-0 gap-3 sm:gap-4 pr-3 sm:pr-4" aria-hidden="true">
                        {halfTrack.map((img, i) =>
                            renderCard(img, `b-${img.src}-${i}`, true, i)
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
