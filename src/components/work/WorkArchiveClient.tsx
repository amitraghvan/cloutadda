"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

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
      />

      {/* Filter Pills */}
      <section className="pb-6 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 ${
                  filter === cat.id
                    ? "bg-[#050505] text-white"
                    : "bg-white text-[#666666] border border-[#E3E3E3] hover:border-[#050505] hover:text-[#050505]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Varied Portfolio Grid */}
      <section className="py-8 sm:py-12 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredProjects.map((project, idx) => {
            const isFeatured = idx === 0 && filteredProjects.length > 2;
            return (
              <Link
                key={project.id}
                href={`/work/${project.slug}`}
                className={`group studio-card rounded-[28px] bg-white border border-[#E3E3E3] overflow-hidden ${
                  isFeatured
                    ? "lg:col-span-12 grid grid-cols-1 lg:grid-cols-12"
                    : "lg:col-span-6 flex flex-col"
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    isFeatured ? "lg:col-span-7 min-h-[280px] sm:min-h-[380px]" : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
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
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#858585]">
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
                    <span className="text-xs font-semibold text-[#858585]">
                      Case Study 0{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#050505] px-4 py-2 text-xs font-semibold text-white group-hover:bg-[#E91E63] transition-colors">
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
