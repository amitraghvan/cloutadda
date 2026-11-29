"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { TrendingUp, Users, Sparkles } from "lucide-react";
import { CREATORS_LIST } from "@/data/creatorsData";
import { ActionButton } from "@/components/ui/ActionButton";
import { gsap } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-animate",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
      );
      tl.fromTo(
        ".hero-visual-animate",
        { opacity: 0, scale: 0.97, y: 14 },
        { opacity: 1, scale: 1, y: 0, duration: 0.65, stagger: 0.08 },
        "-=0.4",
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={containerRef}
      className="bg-[#F4F4F4] pt-6 pb-10 sm:pt-8 sm:pb-14"
      aria-label="Clout Adda Hero"
    >
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#050505] text-white px-6 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_64px_rgba(0,0,0,0.16)]">
          {/* Restrained ambient accents */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E91E63]/18 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#25E6C1]/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="hero-animate flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
                  <span className="h-2 w-2 rounded-full bg-[#E91E63]" />
                  <span>CLOUT ADDA® · Creative Agency</span>
                </span>
                <span className="font-handwritten text-xl text-[#FFDB38] -rotate-2 inline-block">
                  Culture moves fast ✦
                </span>
              </div>

              <h1 className="hero-animate text-hero-display text-white">
                Make Your Brand{" "}
                <span className="text-[#E91E63]">Impossible</span> to Ignore.
              </h1>

              <p className="hero-animate text-body-copy text-white/75 max-w-xl">
                We connect brands with culture, creators and conversations through strategic
                campaigns and unforgettable experiences.
              </p>

              {/* Two Clear CTA Buttons */}
              <div className="hero-animate flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <ActionButton href="/contact" variant="accent" size="lg">
                  Let&apos;s Talk
                </ActionButton>
                <ActionButton href="/work" variant="white" size="lg">
                  Explore Our Work
                </ActionButton>
              </div>

              {/* Discipline Tags */}
              <div className="hero-animate pt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-white/70">
                {["Social Media", "PR & Memes", "Creators", "Live Events", "Podcasts"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>

            {/* Right Visual Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[430px]">
                {/* Geometric Pastel Accents */}
                <div
                  className="hero-visual-animate hidden sm:block absolute -top-4 -left-4 h-16 w-16 rounded-2xl bg-[#FFDB38] rotate-[-10deg] z-0"
                  aria-hidden="true"
                />
                <div
                  className="hero-visual-animate hidden sm:block absolute -bottom-4 -right-4 h-20 w-20 rounded-full bg-[#25E6C1] z-0"
                  aria-hidden="true"
                />

                {/* Main Rounded Photography Frame */}
                <div className="hero-visual-animate relative z-10 aspect-[4/4.3] rounded-[28px] overflow-hidden border border-white/15 bg-[#121212] shadow-2xl group">
                  <Image
                    src="/images/hero-creative-production.jpg"
                    alt="Clout Adda creative production and campaign direction"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 430px"
                    className="object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Floating Stat Pill: Top Left */}
                <div className="hero-visual-animate absolute top-4 left-4 z-20 rounded-2xl bg-[#FFF2BF] px-4 py-2.5 text-[#050505] shadow-xl border border-[#FFDB38]/40">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                    <TrendingUp className="h-3.5 w-3.5 text-[#E91E63]" />
                    <span>Campaign Reach</span>
                  </div>
                  <div className="font-display text-xl font-extrabold leading-tight">
                    500M+ Views
                  </div>
                </div>

                {/* Floating Creator Bar: Bottom */}
                <div className="hero-visual-animate absolute bottom-4 inset-x-4 z-20 rounded-2xl bg-white p-3.5 text-[#050505] shadow-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2.5">
                      {CREATORS_LIST.slice(0, 3).map((creator) => (
                        <div
                          key={creator.id}
                          className="h-9 w-9 rounded-full overflow-hidden border-2 border-white bg-[#F4F4F4] shrink-0"
                        >
                          <img
                            src={creator.image}
                            alt={creator.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="text-xs font-bold leading-tight">500+ Verified Creators</div>
                      <div className="text-[11px] text-[#666666] flex items-center gap-1">
                        <Users className="h-3 w-3 text-[#E91E63]" />
                        <span>50+ Companies Served</span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F8D1E0] text-[#050505]">
                    <Sparkles className="h-4 w-4 text-[#E91E63]" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
