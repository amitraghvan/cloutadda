"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MOTION_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    description: "Discover the brand, audience, objectives and challenges.",
    detail:
      "We examine your brand tone, target subcultures, and category landscape before shaping creative concepts.",
    badge: "bg-[#E91E63] text-white",
    accent: "#E91E63",
  },
  {
    step: "02",
    title: "Plan",
    description: "Develop campaign direction, creative strategy and execution plans.",
    detail:
      "We structure content pillars, creator shortlists, meme formats, and experiential timelines aligned with your goals.",
    badge: "bg-[#25E6C1] text-[#050505]",
    accent: "#25E6C1",
  },
  {
    step: "03",
    title: "Create & Execute",
    description: "Coordinate creators, content, PR, campaigns and experiences.",
    detail:
      "From rapid-turnaround reels and meme production to creator approvals and on-ground stage coordination.",
    badge: "bg-[#FFDB38] text-[#050505]",
    accent: "#FFDB38",
  },
  {
    step: "04",
    title: "Review & Improve",
    description: "Evaluate performance, audience response and campaign outcomes.",
    detail:
      "We track audience feedback, saves, sentiment, and campaign learnings to sharpen what comes next.",
    badge: "bg-white text-[#050505]",
    accent: "#FFFFFF",
  },
];

export function HowWeWorkSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const progressPercent = ((activeIdx + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section className="py-12 sm:py-16 bg-[#F4F4F4]" aria-label="Agency Process">
      <div className="page-shell">
        <Reveal variant="fade-up">
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[36px] bg-[#050505] text-white px-6 py-12 sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#E91E63]/14 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto text-center mb-10 space-y-3">
              <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
                Our Process
              </span>
              <h2 className="text-section-display text-white">From First Idea to Real Impact.</h2>
              <p className="text-body-copy text-white/70">
                Select any phase below to explore how campaigns move from brief to execution.
              </p>
            </div>

            {/* Connected Progress Connector */}
            <div className="relative z-10 mb-8 hidden lg:block px-12">
              <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#E91E63] via-[#25E6C1] to-[#FFDB38]"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.35, ease: MOTION_EASE }}
                />
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`text-left rounded-[24px] border p-6 sm:p-7 flex flex-col justify-between min-h-[240px] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63] ${
                      isActive
                        ? "border-white/40 bg-white/[0.11] -translate-y-1"
                        : "border-white/10 bg-white/[0.05] hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`inline-flex h-9 w-12 items-center justify-center rounded-full font-display text-xs font-extrabold ${item.badge}`}
                      >
                        {item.step}
                      </span>
                      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
                        <circle
                          cx="16"
                          cy="16"
                          r="12"
                          stroke={item.accent}
                          strokeWidth="2"
                          strokeDasharray="4 3"
                        />
                        <circle cx="16" cy="16" r="4.5" fill={item.accent} />
                      </svg>
                    </div>

                    <div className="mt-7 space-y-2">
                      <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>
                      <p
                        className={`text-xs leading-relaxed pt-2 border-t border-white/10 transition-colors ${
                          isActive ? "text-white/90" : "text-white/50"
                        }`}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
