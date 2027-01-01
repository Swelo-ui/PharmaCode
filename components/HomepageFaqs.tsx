"use client";

import { useId, useState } from "react";
import motion from "./StudyMotion.module.css";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
    q: string;
    a: string;
}

interface HomepageFaqsProps {
    faqs: FaqItem[];
}

export function HomepageFaqs({ faqs }: HomepageFaqsProps) {
    const prefix = useId();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="mx-auto w-full max-w-[760px] px-4 sm:px-6 py-12 sm:py-16">
            {/* Heading Section */}
            <div className="mb-8 text-center">
                <div className="inline-flex items-center gap-2 mb-3 bg-[#EEF2FF] text-[#3B5BDB] rounded-full px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-wider">
                    <HelpCircle size={14} className="shrink-0" />
                    Help & Support
                </div>
                <h2 className="mb-2 font-display text-[26px] sm:text-[34px] font-black text-primary tracking-tight">
                    Frequently Asked Questions
                </h2>
                <p className="font-sans text-[13px] sm:text-[14px] text-[#50658A]">
                    Everything you need to know about B.Pharm NEP 2020 and PharmaCode resources
                </p>
            </div>

            {/* Accordion List */}
            <div className="flex flex-col gap-3">
                {faqs.map((faq, i) => {
                    const panel = `${prefix}-answer-${i}`;
                    const isOpen = openIndex === i;
                    return (
                        <div
                            key={i}
                            className="rounded-[16px] border bg-white motion-safe:transition-colors motion-safe:duration-200"
                            style={{
                                borderColor: isOpen ? "#4C6EF5" : "#E8EDFF",
                                boxShadow: isOpen ? "0 4px 20px rgba(76, 110, 245, 0.08)" : "none",
                            }}
                        >
                            {/* Accordion Header */}
                            <h3 className="m-0">
                                <button
                                    type="button"
                                    aria-controls={panel}
                                    onClick={() => toggleFaq(i)}
                                    className="font-display text-[14px] sm:text-[16px] font-extrabold text-primary leading-snug w-full flex items-center justify-between gap-4 text-left px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C6EF5] rounded-[16px] select-none"
                                    aria-expanded={isOpen}
                                >
                                    {faq.q}
                                    <span aria-hidden="true"
                                        className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full motion-safe:transition-colors motion-safe:duration-200"
                                        style={{
                                            background: isOpen ? "#EEF2FF" : "#F3F4F6",
                                            color: isOpen ? "#4C6EF5" : "#50658A",
                                        }}
                                    >
                                        <ChevronDown
                                            size={16}
                                            className="motion-safe:transition-transform motion-safe:duration-200"
                                            style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                                        />
                                    </span>
                                </button>
                            </h3>

                            {/* Accordion Content */}
                            <div
                                id={panel}
                                aria-hidden={!isOpen}
                                className={motion.answer}
                            >
                                <div className="min-h-0 overflow-hidden">
                                    <p className="faq-answer px-5 pb-5 pt-1 font-sans text-[13px] sm:text-[14px] leading-[1.65] text-[#50658A]">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
