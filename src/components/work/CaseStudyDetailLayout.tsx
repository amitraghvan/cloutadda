"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Calendar, CheckCircle2, MapPin, Users } from "lucide-react";
import { LightboxModal } from "@/components/shared/LightboxModal";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { BreadcrumbNav } from "@/components/seo/BreadcrumbNav";

type CaseStudy = (typeof PORTFOLIO_LIST)[number];

interface CaseStudyDetailLayoutProps {
  study: CaseStudy;
  related: CaseStudy[];
  rosterTitle: string;
  rosterSubtitle?: string;
  thematicNote?: string;
}

export function CaseStudyDetailLayout({
  study,
  related,
  rosterTitle,
  rosterSubtitle,
  thematicNote,
}: CaseStudyDetailLayoutProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <>
      <section className="pt-8 pb-8 md:pt-12 md:pb-10 bg-[#F4F4F4]">
        <div className="page-shell">
          <Reveal variant="fade-up">
            <div className="rounded-[28px] sm:rounded-[34px] bg-white border border-[#E3E3E3] p-7 sm:p-12 lg:p-14 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E3E3E3] bg-[#F4F4F4] px-4 py-1.5 text-xs font-semibold text-[#050505] hover:border-[#050505] transition-colors group"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 text-[#E91E63] transition-transform group-hover:-translate-x-0.5" />
                    <span>Back to Work</span>
                  </Link>
                  <BreadcrumbNav
                    items={[
                      { name: "Home", path: "/" },
                      { name: "Work", path: "/work" },
                      { name: study.title, path: `/work/${study.slug}` },
                    ]}
                  />
                </div>

                <Link
                  href="/services/social-events-marketing"
                  className="inline-flex items-center rounded-full bg-[#F8D1E0] px-4 py-1.5 text-xs font-bold text-[#050505] hover:bg-[#E91E63] hover:text-white transition-colors"
                >
                  {study.category}
                </Link>
              </div>

              <div className="max-w-4xl space-y-4">
                <h1 className="text-hero-display text-[#050505]">{study.title}</h1>
                <p className="text-body-copy text-[#666666] max-w-3xl">{study.heroTagline}</p>
              </div>

              {(study.date || study.venue || study.partner || study.audience) && (
                <div className="pt-4 border-t border-[#E3E3E3] flex flex-wrap gap-6 text-xs sm:text-sm font-medium text-[#050505]">
                  {study.date && (
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#E91E63]" />
                      <span>{study.date}</span>
                    </span>
                  )}
                  {study.venue && (
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#E91E63]" />
                      <span>{study.venue}</span>
                    </span>
                  )}
                  {study.audience && (
                    <span className="inline-flex items-center gap-2 font-bold">
                      <Users className="h-4 w-4 text-[#25E6C1]" />
                      <span>{study.audience}</span>
                    </span>
                  )}
                  {study.partner && (
                    <span className="text-[#666666]">Partner: {study.partner}</span>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-10 bg-[#F4F4F4]">
        <div className="page-shell">
          <Reveal variant="clip-up">
            <div className="relative aspect-[21/9] min-h-[240px] max-h-[560px] w-full overflow-hidden rounded-[28px] sm:rounded-[34px] border border-[#E3E3E3] bg-[#050505]">
              <Image
                src={study.heroImage}
                alt={`${study.title} — ${study.heroTagline}`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1160px"
                className="object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-[28px] bg-white border border-[#E3E3E3] p-7 sm:p-10 space-y-4">
              <span className="inline-block rounded-full bg-[#F4F4F4] px-3 py-1 text-xs font-semibold text-[#050505]">
                Project Overview
              </span>
              <p className="text-body-copy text-[#050505] leading-relaxed">{study.overview}</p>
            </div>

            <div className="rounded-[28px] bg-white border border-[#E3E3E3] p-7 sm:p-10 space-y-5">
              <h2 className="text-card-display text-[#050505]">Clout Adda&apos;s Role</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {study.cloutAddaContribution.map((role) => (
                  <div
                    key={role}
                    className="rounded-2xl bg-[#F4F4F4] p-4 flex items-start gap-3 text-sm font-medium text-[#050505]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#E91E63] shrink-0 mt-0.5" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] bg-white border border-[#E3E3E3] p-7 sm:p-10 space-y-4">
              <h2 className="text-card-display text-[#050505]">Key Highlights</h2>
              <div className="space-y-3">
                {study.keyHighlights.map((hl) => (
                  <div
                    key={hl}
                    className="rounded-2xl border border-[#E3E3E3] bg-[#F4F4F4]/60 px-5 py-3.5 text-sm text-[#050505]"
                  >
                    {hl}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-[28px] bg-[#050505] text-white p-7 sm:p-8 space-y-5">
              <div>
                <span className="inline-block rounded-full bg-[#E91E63] px-3 py-1 text-xs font-semibold text-white">
                  {rosterTitle}
                </span>
                {rosterSubtitle && (
                  <p className="mt-2.5 text-xs text-white/65 leading-relaxed">{rosterSubtitle}</p>
                )}
              </div>

              <div className="space-y-2.5">
                {study.speakersOrArtists.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between border-b border-white/10 pb-2.5 text-sm font-medium"
                  >
                    <span>{item}</span>
                    <span className="text-xs font-bold text-[#25E6C1]">0{idx + 1}</span>
                  </div>
                ))}
              </div>

              {thematicNote && (
                <p className="pt-2 text-xs text-white/60 leading-relaxed">{thematicNote}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-[#F4F4F4]">
        <div className="page-shell">
          <h2 className="text-card-display text-[#050505] mb-6">Visual Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {study.gallery.map((img, i) => (
              <button
                key={img + i}
                type="button"
                onClick={() => setActiveImage(img)}
                className="group relative aspect-video rounded-[24px] overflow-hidden border border-[#E3E3E3] bg-white cursor-pointer text-left"
              >
                <img
                  src={img}
                  alt={`${study.title} gallery photo ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#050505] opacity-0 group-hover:opacity-100 transition-opacity">
                  Expand
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-card-display text-[#050505]">Related Projects</h2>
            <Link href="/work" className="text-sm font-semibold text-[#E91E63] hover:underline">
              All Projects ↗
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={`/work/${rel.slug}`}
                className="group studio-card rounded-[24px] bg-white border border-[#E3E3E3] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#F4F4F4] px-3 py-1 text-xs font-semibold text-[#666666]">
                    {rel.category}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#050505] group-hover:text-[#E91E63] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#666666] line-clamp-2">{rel.overview}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E3E3E3] flex items-center justify-between text-xs font-semibold text-[#050505] group-hover:text-[#E91E63]">
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeCtaSection />

      {activeImage && (
        <LightboxModal
          isOpen={!!activeImage}
          onClose={() => setActiveImage(null)}
          imageUrl={activeImage}
          caption={`${study.title} — Visual Documentation`}
        />
      )}
    </>
  );
}
