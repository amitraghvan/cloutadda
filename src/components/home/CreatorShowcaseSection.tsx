"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CREATORS_LIST } from "@/data/creatorsData";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export function CreatorShowcaseSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -310 : 310;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-24 bg-[#F4F4F4]" aria-label="Creator Network">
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
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("right")}
                aria-label="Scroll creators right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E3E3] bg-white text-[#050505] hover:border-[#050505] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <Link
              href="/services/influencer-marketing"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#050505] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>Creator Practice</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <StaggerGroup>
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar lg:grid lg:grid-cols-5 lg:gap-4 xl:gap-5 lg:overflow-visible lg:pb-0"
          >
            {CREATORS_LIST.map((creator) => {
              const isExtendedMonogram = creator.monogram.length > 2;
              return (
                <StaggerItem
                  key={creator.id}
                  className="snap-start shrink-0 w-[270px] sm:w-[290px] lg:w-auto flex"
                >
                  <article className="group studio-card w-full rounded-[28px] bg-white border border-[#E3E3E3] p-4 flex flex-col justify-between">
                    <div>
                      {/* Pastel Arch Medallion Stage matching About Page Leadership Language */}
                      <div
                        className="relative h-[215px] xl:h-[228px] w-full rounded-t-full rounded-b-[20px] flex items-center justify-center overflow-hidden mb-4 border border-[#050505]/[0.05] shadow-[inset_0_2px_10px_rgba(0,0,0,0.03)] transition-colors duration-300 bg-[var(--arch-bg)] group-hover:bg-[var(--arch-hover)]"
                        style={
                          {
                            "--arch-bg": creator.pastelBg,
                            "--arch-hover": creator.pastelHoverBg,
                          } as CSSProperties
                        }
                      >
                        {/* Subtle minimal orbit ring + brand accent dot */}
                        <div
                          className="relative flex h-[116px] w-[116px] xl:h-[126px] xl:w-[126px] items-center justify-center rounded-full border border-[#111111]/10"
                          aria-hidden="true"
                        >
                          <span className="absolute top-1 left-4 h-2 w-2 rounded-full bg-[#E91E63]/80" />
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 12 12"
                            fill="none"
                            className="absolute bottom-2 right-3 text-[#050505]/40"
                          >
                            <path
                              d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8L6 0Z"
                              fill="currentColor"
                            />
                          </svg>

                          {/* White Circular Monogram Medallion */}
                          <div className="h-[86px] w-[86px] xl:h-[94px] xl:w-[94px] rounded-full bg-white border-2 border-[#111111] flex items-center justify-center shadow-[0_8px_20px_rgba(5,5,5,0.08)] transition-transform duration-300 ease-out group-hover:scale-[1.05]">
                            <span
                              className={`font-display font-extrabold tracking-tight text-[#050505] leading-none select-none ${
                                isExtendedMonogram
                                  ? "text-2xl xl:text-[26px]"
                                  : "text-[28px] xl:text-[32px]"
                              }`}
                            >
                              {creator.monogram}
                            </span>
                          </div>
                        </div>

                        {creator.verified && (
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#050505] shadow-sm">
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-[#E91E63]"
                              aria-hidden="true"
                            />
                            <span>Verified</span>
                          </span>
                        )}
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

                    <div className="mt-4 pt-3 border-t border-[#E3E3E3] px-1 flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#888888]">
                        {creator.metricLabel}
                      </span>
                      <span className="font-display text-lg font-extrabold text-[#050505] shrink-0">
                        {creator.audienceMetric}
                      </span>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerGroup>

        <p className="mt-4 text-xs text-[#888888]">
          Listed audience metrics reflect documented brochure baselines; collaborations are scoped
          campaign-by-campaign.
        </p>
      </div>
    </section>
  );
}
