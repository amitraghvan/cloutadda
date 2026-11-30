"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, Users } from "lucide-react";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { ActionButton } from "@/components/ui/ActionButton";
import { MOTION_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const FILTER_OPTIONS = [
  { id: "all", label: "All Work" },
  { id: "summits", label: "Summits & Conclaves" },
  { id: "creators", label: "Creator Economy" },
  { id: "live", label: "Live & Music" },
];

function matchesFilter(category: string, filterId: string) {
  if (filterId === "all") return true;
  if (filterId === "summits") {
    return (
      category === "Conclave & Leadership" || category === "Business & Entrepreneurship"
    );
  }
  if (filterId === "creators") {
    return category === "Creator Summit & Creator Economy";
  }
  if (filterId === "live") {
    return (
      category === "Fashion & Live Experience" || category === "Live Music & Brand Experience"
    );
  }
  return true;
}

export function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects = PORTFOLIO_LIST.filter((p) => matchesFilter(p.category, activeFilter));

  return (
    <section id="selected-work" className="py-14 sm:py-20 bg-[#F4F4F4]">
      <div className="page-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
              Selected Work
            </span>
            <h2 className="mt-3 text-section-display text-[#050505]">
              Real Moments. Real Execution.
            </h2>
          </div>

          <ActionButton href="/work" variant="primary" size="sm">
            All Case Studies
          </ActionButton>
        </div>

        {/* Working Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter case studies">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(opt.id)}
                className={`relative rounded-full px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63] ${
                  isActive
                    ? "text-white"
                    : "bg-white text-[#666666] border border-[#E3E3E3] hover:text-[#050505] hover:border-[#050505]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="home-work-filter"
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                    className="absolute inset-0 rounded-full bg-[#050505] -z-0"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filtered Case Study Cards */}
        <AnimatePresence mode="popLayout">
          <div className="space-y-6">
            {visibleProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: MOTION_EASE }}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="group studio-card rounded-[28px] sm:rounded-[32px] bg-white border border-[#E3E3E3] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                  >
                    {/* Image Column with Clip Reveal & Hover Zoom */}
                    <div
                      className={`lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] p-3 sm:p-4 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <Reveal variant="clip-up" className="h-full w-full">
                        <div className="relative h-full w-full min-h-[240px] sm:min-h-[310px] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#050505]">
                          <img
                            src={project.heroImage}
                            alt={`${project.title} — ${project.category}: ${project.heroTagline}`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-[#050505] shadow-sm">
                            {project.category}
                          </span>
                        </div>
                      </Reveal>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#888888]">
                          {project.date && (
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-[#E91E63]" />
                              {project.date}
                            </span>
                          )}
                          {project.audience && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#BDF8EB] px-3 py-0.5 text-xs font-bold text-[#050505]">
                              <Users className="h-3.5 w-3.5" />
                              {project.audience}
                            </span>
                          )}
                        </div>

                        <h3 className="text-card-display text-[#050505] group-hover:text-[#E91E63] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-base text-[#666666] leading-relaxed line-clamp-3">
                          {project.overview}
                        </p>

                        <div className="pt-2">
                          <span className="text-xs font-semibold text-[#888888] block mb-2">
                            Documented Role
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.cloutAddaContribution.slice(0, 3).map((role) => (
                              <span
                                key={role}
                                className="rounded-full bg-[#F4F4F4] px-3 py-1 text-xs font-medium text-[#050505]"
                              >
                                {role}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#E3E3E3] flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#888888]">
                          0{idx + 1} / 0{visibleProjects.length}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#050505] px-4 py-2 text-xs font-semibold text-white group-hover:bg-[#E91E63] transition-colors">
                          <span>View Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
}
