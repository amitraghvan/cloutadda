"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { MOTION_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "Conclave & Leadership", label: "Summits & Conclaves" },
  { id: "Creator Summit & Creator Economy", label: "Creator Economy" },
  { id: "Business & Entrepreneurship", label: "Entrepreneurship" },
  { id: "Fashion & Live Experience", label: "Fashion & Lifestyle" },
  { id: "Live Music & Brand Experience", label: "Live Stadium Music" },
];

export function WorkArchiveClient() {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all" ? PORTFOLIO_LIST : PORTFOLIO_LIST.filter((p) => p.category === filter);

  return (
    <>
      <PageHeader
        badge="Selected Work"
        title="Ideas Are Nice. Execution Is"
        accentWord="Better."
        description="Explore our documented summits, creator gatherings, brand activations, and stadium-scale live music experiences."
        backHref="/"
        backLabel="Back to Home"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
        highlights={[
          "5 Documented Flagship Case Studies",
          "Campus Summits, Brand Pop-Ups & Concerts",
          "Up to 30,000+ Live Audience Scale",
        ]}
        stickerNote="Real execution ✦"
      />

      {/* Animated Filter Pills */}
      <section className="pb-6 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Work archive filters">
            {CATEGORIES.map((cat) => {
              const isActive = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(cat.id)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "bg-white text-[#666666] border border-[#E3E3E3] hover:border-[#050505] hover:text-[#050505]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-archive-filter"
                      transition={{ duration: 0.25, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-full bg-[#050505]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-8 sm:py-12 bg-[#F4F4F4]">
        <div className="page-shell">
          <AnimatePresence mode="popLayout">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {filteredProjects.map((project, idx) => {
                const isFeatured = idx === 0 && filteredProjects.length > 2;
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: MOTION_EASE }}
                    className={isFeatured ? "lg:col-span-12" : "lg:col-span-6"}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      className={`group studio-card h-full rounded-[28px] bg-white border border-[#E3E3E3] overflow-hidden ${
                        isFeatured ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden ${
                          isFeatured
                            ? "lg:col-span-7 min-h-[280px] sm:min-h-[380px]"
                            : "aspect-[16/10]"
                        }`}
                      >
                        <Reveal variant="clip-up" className="h-full w-full">
                          <img
                            src={project.heroImage}
                            alt={`${project.title} — ${project.category}: ${project.heroTagline}`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </Reveal>
                        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#050505] shadow-sm">
                          {project.category}
                        </span>
                      </div>

                      <div
                        className={`p-7 sm:p-9 flex flex-col justify-between gap-6 ${
                          isFeatured ? "lg:col-span-5" : "flex-1"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#888888]">
                            {project.date && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5 text-[#E91E63]" />
                                {project.date}
                              </span>
                            )}
                            {project.venue && (
                              <span className="inline-flex items-center gap-1 truncate max-w-[200px]">
                                <MapPin className="h-3.5 w-3.5 text-[#E91E63]" />
                                {project.venue.split("·")[0]}
                              </span>
                            )}
                            {project.audience && (
                              <span className="inline-flex items-center gap-1 font-semibold text-[#050505]">
                                <Users className="h-3.5 w-3.5 text-[#25E6C1]" />
                                {project.audience}
                              </span>
                            )}
                          </div>

                          <h2 className="text-card-display text-[#050505] group-hover:text-[#E91E63] transition-colors">
                            {project.title}
                          </h2>

                          <p className="text-sm text-[#666666] leading-relaxed line-clamp-3">
                            {project.overview}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {project.cloutAddaContribution.slice(0, 3).map((item) => (
                              <span
                                key={item}
                                className="rounded-full bg-[#F4F4F4] px-3 py-1 text-[11px] font-medium text-[#050505]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-[#E3E3E3] flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#888888]">
                            Case Study 0{idx + 1}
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

      <HomeCtaSection />
    </>
  );
}
