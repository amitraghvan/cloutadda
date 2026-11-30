"use client";

import "./creatorShowcase.css";
import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CREATORS_LIST } from "@/data/creatorsData";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export function CreatorShowcaseSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -330 : 330;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="py-20 sm:py-28 bg-[#F4F4F4]" aria-label="Creator Network">
      <div className="creator-network-shell">
        {/* Balanced Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="space-y-3.5 max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#BDF8EB] px-4 py-1.5 text-xs font-bold text-[#050505]">
              Creator Network
            </span>
            <h2 className="text-section-display text-[#050505]">
              Voices That Move Audiences.
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => scrollByCard("left")}
                aria-label="Scroll creators left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E3E3E3] bg-white text-[#050505] hover:border-[#050505] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("right")}
                aria-label="Scroll creators right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E3E3E3] bg-white text-[#050505] hover:border-[#050505] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <Link
              href="/services/influencer-marketing"
              className="inline-flex items-center gap-2 rounded-full bg-[#050505] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>Creator Practice</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Spacious Responsive Layout: Carousel (<768px) -> 2 Cols (768px) -> 3 Cols (1024px) -> 5 Cols (1280px+) */}
        <StaggerGroup>
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3 xl:grid-cols-5 xl:gap-5 2xl:gap-6"
          >
            {CREATORS_LIST.map((creator) => {
              const isExtendedMonogram = creator.monogram.length > 2;
              return (
                <StaggerItem
                  key={creator.id}
                  className="snap-start shrink-0 w-[300px] sm:w-[320px] md:w-auto flex"
                >
                  <article className="group creator-showcase-card w-full min-h-[480px] rounded-[28px] bg-white border border-[#E3E3E3] p-[20px] xl:p-[22px] flex flex-col">
                    {/* Pastel Arch Medallion Visual */}
                    <div
                      className="relative aspect-[4/4.35] min-h-[225px] xl:min-h-[235px] w-full rounded-t-full rounded-b-[22px] flex items-center justify-center overflow-hidden border border-[#050505]/[0.05] shadow-[inset_0_2px_12px_rgba(0,0,0,0.03)] transition-colors duration-300 bg-[var(--arch-bg)] group-hover:bg-[var(--arch-hover)]"
                      style={
                        {
                          "--arch-bg": creator.pastelBg,
                          "--arch-hover": creator.pastelHoverBg,
                        } as CSSProperties
                      }
                    >
                      {/* Delicate Ambient Ring & Single Pink Accent */}
                      <div
                        className="relative flex h-[128px] w-[128px] xl:h-[136px] xl:w-[136px] items-center justify-center rounded-full border border-[#111111]/10"
                        aria-hidden="true"
                      >
                        <span className="absolute top-1.5 left-4 h-2 w-2 rounded-full bg-[#E91E63]/80" />
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 12 12"
                          fill="none"
                          className="absolute bottom-2.5 right-3.5 text-[#050505]/40"
                        >
                          <path
                            d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8L6 0Z"
                            fill="currentColor"
                          />
                        </svg>

                        {/* Optical White Medallion */}
                        <div className="h-[92px] w-[92px] xl:h-[98px] xl:w-[98px] rounded-full bg-white border-2 border-[#111111] flex items-center justify-center shadow-[0_8px_22px_rgba(5,5,5,0.08)] transition-transform duration-300 ease-out group-hover:scale-[1.04]">
                          <span
                            className={`font-display font-extrabold tracking-tight text-[#050505] leading-none select-none ${
                              isExtendedMonogram
                                ? "text-[25px] xl:text-[27px]"
                                : "text-[30px] xl:text-[34px]"
                            }`}
                          >
                            {creator.monogram}
                          </span>
                        </div>
                      </div>

                      {creator.verified && (
                        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#050505] shadow-sm">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#E91E63]"
                            aria-hidden="true"
                          />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>

                    {/* Readable Editorial Metadata & Summary */}
                    <div className="mt-5 px-0.5 flex-1 flex flex-col">
                      <div>
                        <span className="inline-block rounded-full bg-[#F4F4F4] px-3 py-1 text-xs font-semibold text-[#555555]">
                          {creator.category}
                        </span>

                        <h3 className="mt-3 font-display text-[21px] xl:text-[22px] font-bold leading-tight text-[#050505]">
                          {creator.name}
                        </h3>

                        <p className="mt-2.5 text-[13.5px] sm:text-sm text-[#666666] leading-[1.6] line-clamp-3">
                          {creator.summary}
                        </p>
                      </div>

                      {/* Flush Bottom Metric Footer */}
                      <div className="mt-auto pt-5">
                        <div className="pt-3.5 border-t border-[#E3E3E3] flex items-baseline justify-between gap-2">
                          <span className="text-xs font-medium text-[#888888]">
                            {creator.metricLabel}
                          </span>
                          <span className="font-display text-xl font-extrabold text-[#050505] shrink-0">
                            {creator.audienceMetric}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerGroup>

        <p className="mt-6 text-xs text-[#777777]">
          Listed audience metrics reflect documented brochure baselines; collaborations are scoped
          campaign-by-campaign.
        </p>
      </div>
    </section>
  );
}
