"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CREATORS_LIST } from "@/data/creatorsData";

export function CreatorShowcaseSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -320 : 320;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#F4F4F4]">
      <div className="page-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#BDF8EB] px-4 py-1.5 text-xs font-bold text-[#050505]">
              Creator Network
            </span>
            <h2 className="mt-3 text-section-display text-[#050505]">
              Voices That Move Audiences.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard("left")}
                aria-label="Scroll creators left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E3E3] bg-white text-[#050505] hover:border-[#050505] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("right")}
                aria-label="Scroll creators right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E3E3] bg-white text-[#050505] hover:border-[#050505] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <Link
              href="/services/influencer-marketing"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#050505] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>Creator Practice</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
        >
          {CREATORS_LIST.map((creator) => (
            <div
              key={creator.id}
              className="studio-card snap-start shrink-0 w-[275px] sm:w-[295px] lg:w-auto rounded-[28px] bg-white border border-[#E3E3E3] p-4 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/4.5] w-full rounded-[20px] overflow-hidden bg-[#F4F4F4] mb-4">
                  <img
                    src={creator.image}
                    alt={creator.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#050505] shadow-sm">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E91E63]" />
                    <span>Verified</span>
                  </span>
                </div>

                <div className="px-1">
                  <span className="inline-block rounded-full bg-[#F4F4F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#666666]">
                    {creator.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#050505]">
                    {creator.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#666666] leading-relaxed line-clamp-2">
                    {creator.summary}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E3E3E3] px-1 flex items-baseline justify-between">
                <span className="text-[11px] font-medium text-[#888888]">
                  {creator.metricLabel}
                </span>
                <span className="font-display text-lg font-extrabold text-[#050505]">
                  {creator.audienceMetric}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-[#888888]">
          Listed audience metrics reflect documented brochure baselines; collaborations are scoped
          campaign-by-campaign.
        </p>
      </div>
    </section>
  );
}
