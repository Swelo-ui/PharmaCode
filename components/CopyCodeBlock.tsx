"use client";

import { useEffect, useRef, useState } from "react";
import motion from "./StudyMotion.module.css";
import { Check, Copy, Terminal } from "lucide-react";

interface CopyCodeBlockProps {
    title?: string;
    subtitle?: string;
    code: string;
    accentColor?: string;
    label?: string;
}

export function CopyCodeBlock({
    title,
    subtitle,
    code,
    accentColor = "#4C6EF5",
    label = "Copy",
}: CopyCodeBlockProps) {
    const [status, setStatus] = useState<"idle" | "pending" | "copied" | "failed">("idle");
    const copied = status === "copied";
    const button = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (status !== "copied" && status !== "failed") return;
        const timer = window.setTimeout(() => setStatus("idle"), status === "failed" ? 5000 : 1800);
        return () => window.clearTimeout(timer);
    }, [status]);

    const handleCopy = async () => {
        if (status === "pending") return;
        setStatus("pending");
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(code);
            } else {
                const textarea = document.createElement("textarea");
                textarea.value = code;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                try {
                    textarea.focus({ preventScroll: true });
                    textarea.select();
                    if (!document.execCommand("copy")) throw new Error("Copy unavailable");
                } finally {
                    textarea.remove();
                    button.current?.focus({ preventScroll: true });
                }
            }
            setStatus("copied");
        } catch {
            setStatus("failed");
        }
    };

    return (
        <div className="rounded-2xl border border-[#DDE6FF] bg-white shadow-sm overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 sm:p-4 border-b border-[#F1F5F9]">
                <div className="min-w-0 flex-1">
                    {title ? (
                        <h3 className="font-display text-[15px] sm:text-[16.5px] font-bold text-[#1A2B6B] flex items-center gap-2">
                            <Terminal
                                className="w-4 h-4 shrink-0"
                                style={{ color: accentColor }}
                            />
                            <span className="break-words">{title}</span>
                        </h3>
                    ) : null}
                    {subtitle ? (
                        <p className="font-sans text-[12.5px] sm:text-[13px] text-[#64748B] mt-1">
                            {subtitle}
                        </p>
                    ) : null}
                </div>

                <button
                    type="button"
                    ref={button}
                    data-copied={copied}
                    aria-disabled={status === "pending"}
                    onClick={handleCopy}
                    aria-label={copied ? "Copied to clipboard" : `Copy ${title ?? "code"}`}
                    className={`${motion.copy} inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-sans text-[12px] font-bold transition-colors ${
                        copied
                            ? "border-[#10B981] bg-[#ECFDF5] text-[#065F46]"
                            : "border-[#DDE6FF] bg-[#F0F4FF] text-[#1A2B6B] hover:border-[#4C6EF5] hover:bg-[#E0E7FF]"
                    }`}
                >
                    {copied ? (
                        <>
                            <Check className="h-3.5 w-3.5 shrink-0" />
                            <span>Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy className="h-3.5 w-3.5 shrink-0" />
                            <span>{label}</span>
                        </>
                    )}
                </button>
                <p role="status" className={status === "failed" ? "w-full text-sm text-[#9F1239]" : "sr-only"}>
                    {copied ? "Copied to clipboard" : status === "failed" ? "Copy failed. Select the code and copy it manually." : ""}
                </p>
            </div>

            <pre className="p-4 sm:p-5 bg-[#0F172A] text-[#E2E8F0] font-mono text-[12.5px] leading-relaxed overflow-x-auto">
                <code>{code}</code>
            </pre>
        </div>
    );
}
