import React from "react";
import { Star, Quote, ExternalLink, MessageSquarePlus } from "lucide-react";
import { getAllStudentReviews, type StudentReview } from "@/lib/reviews";

export type { StudentReview };

const PLAY_STORE_REVIEW_URL =
  "https://play.google.com/store/apps/details?id=com.pharmacode.bpharm&pcampaignid=web_share";

function ReviewCard({ review }: { review: StudentReview }) {
  return (
    <div className="relative flex flex-col w-[330px] sm:w-[350px] shrink-0 p-6 rounded-xl border border-[#E2E8F0] bg-white shadow-md transition-transform duration-200 hover:scale-[1.02]">
      {/* Top-right quote icon */}
      <Quote
        className="absolute top-4 right-4 h-8 w-8 text-[#DBEAFE] pointer-events-none"
        aria-hidden="true"
      />

      {/* 5-star rating */}
      <div className="flex gap-1 mb-4" role="img" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, idx) => {
          const filled = idx < review.rating;
          return (
            <Star
              key={idx}
              aria-hidden="true"
              className={`h-4 w-4 ${
                filled
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-200 text-gray-200"
              }`}
            />
          );
        })}
      </div>

      {/* Review copy (4-line clamp) */}
      <p className="text-sm leading-relaxed mb-4 text-[#475569] line-clamp-4 font-sans text-left">
        &ldquo;{review.comment}&rdquo;
      </p>

      {/* Author footer */}
      <div className="mt-auto pt-4 border-t border-[#F1F5F9] flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.avatarBg} text-white font-display font-bold text-xs flex items-center justify-center shrink-0 shadow-xs`}
        >
          {review.initials}
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-sm text-[#0F1D5C] truncate font-sans">
            {review.name}
          </div>
          <div className="text-xs text-[#64748B] truncate font-sans">
            {review.role}
          </div>
        </div>
      </div>
    </div>
  );
}

export async function StudentReviewsMarquee() {
  const { row1, row2 } = await getAllStudentReviews();

  return (
    <section
      aria-labelledby="student-reviews-heading"
      className="py-14 sm:py-16 bg-[#F8FAFF] border-y border-[#E8EDFF] overflow-hidden"
    >
      {/* Top centered header */}
      <div className="mx-auto max-w-[1080px] px-4 sm:px-8 text-center mb-10">
        <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold bg-[#EEF2FF] text-[#3B5BDB] border border-[#C7D2FE] mb-3 font-sans">
          Student Reviews
        </span>
        <h2
          id="student-reviews-heading"
          className="font-display text-[26px] sm:text-[34px] font-black text-[#1A2B6B] mb-3 tracking-tight"
        >
          What B.Pharm Students Say
        </h2>
        <p className="font-sans text-[14px] sm:text-[15px] text-[#50658A] max-w-[600px] mx-auto mb-5">
          Trusted by pharmacy students across India for PCI NEP 2020 unit-wise notes, AI study help, and career kits.
        </p>
        <a
          href={PLAY_STORE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white border border-[#C7D2FE] px-4 py-2 text-xs sm:text-sm font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] hover:border-[#4C6EF5] transition-colors shadow-2xs font-sans"
        >
          <MessageSquarePlus className="h-4 w-4 text-[#3B5BDB]" />
          Rate &amp; Review PharmaCode on Google Play
          <ExternalLink className="h-3.5 w-3.5 text-[#50658A]" />
        </a>
      </div>

      {/* Row 1: Right-to-left (40s) */}
      <div
        className="group flex overflow-hidden mb-6 select-none"
        style={{ "--gap": "1rem", "--duration": "40s" } as React.CSSProperties}
      >
        {[0, 1].map((pass) => (
          <div
            key={pass}
            aria-hidden={pass === 1}
            className="flex shrink-0 gap-4 pr-4 animate-marquee-left group-hover:[animation-play-state:paused]"
          >
            {row1.map((rev) => (
              <ReviewCard key={`${pass}-${rev.id}`} review={rev} />
            ))}
          </div>
        ))}
      </div>

      {/* Row 2: Left-to-right (45s) */}
      <div
        className="group flex overflow-hidden select-none"
        style={{ "--gap": "1rem", "--duration": "45s" } as React.CSSProperties}
      >
        {[0, 1].map((pass) => (
          <div
            key={pass}
            aria-hidden={pass === 1}
            className="flex shrink-0 gap-4 pr-4 animate-marquee-right group-hover:[animation-play-state:paused]"
          >
            {row2.map((rev) => (
              <ReviewCard key={`${pass}-${rev.id}`} review={rev} />
            ))}
          </div>
        ))}
      </div>

      {/* Bottom trust / stats bar */}
      <div className="mx-auto max-w-[1080px] px-4 mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-[#475569] font-sans">
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="font-bold text-[#1A2B6B]">4.8/5 Average Rating</span>
        </div>
        <span className="hidden sm:inline-block h-4 w-px bg-[#CBD5E1]" aria-hidden="true" />
        <span>500+ Pharmacy Students</span>
        <span className="hidden sm:inline-block h-4 w-px bg-[#CBD5E1]" aria-hidden="true" />
        <span>PCI NEP 2020 Aligned</span>
      </div>
    </section>
  );
}
