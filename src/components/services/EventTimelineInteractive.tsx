"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

const EVENT_PHASES = [
  {
    id: "before",
    num: "01",
    label: "Before",
    title: "Pre-Event Anticipation",
    summary: "Build momentum and attendance before doors ever open.",
    bullets: [
      "Pre-event anticipation & campus ambassador drives",
      "Creator teasers & speaker announcements",
      "Targeted event communication & ticketing hype",
    ],
    badge: "bg-[#F8D1E0] text-[#050505]",
  },
  {
    id: "during",
    num: "02",
    label: "During",
    title: "Live Experience",
    summary: "Turn live energy into unforgettable audience participation.",
    bullets: [
      "On-ground stage & hospitality coordination",
      "Interactive brand booths & audience touchpoints",
      "Real-time social clips & creator collaborations",
    ],
    badge: "bg-[#BDF8EB] text-[#050505]",
  },
  {
    id: "after",
    num: "03",
    label: "After",
    title: "Digital Afterglow",
    summary: "Extend a single evening into weeks of cultural conversation.",
    bullets: [
      "Event highlights & cinematic recap reels",
      "Attendee & creator story amplification",
      "Post-event narrative & brand recall storytelling",
    ],
    badge: "bg-[#FFF2BF] text-[#050505]",
  },
];

export function EventTimelineInteractive() {
  const [activePhase, setActivePhase] = useState(0);
  const current = EVENT_PHASES[activePhase]!;
  const progress = ((activePhase + 1) / EVENT_PHASES.length) * 100;

  return (
    <div className="rounded-[28px] bg-[#050505] text-white p-7 sm:p-10 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-white">
            Event Arc
          </span>
          <h2 className="mt-3 text-secondary-display text-white">
            Before, During, and After the Stage.
          </h2>
        </div>

        <div className="flex gap-2">
          {EVENT_PHASES.map((phase, idx) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => setActivePhase(idx)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                activePhase === idx
                  ? "bg-[#E91E63] text-white"
                  : "bg-white/10 text-white/75 hover:bg-white/20"
              }`}
            >
              {phase.num} · {phase.label}
            </button>
          ))}
        </div>
      </div>

      {/* Animated Progress Track */}
      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#E91E63] via-[#25E6C1] to-[#FFDB38]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: MOTION_EASE }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-2xl bg-white/[0.06] border border-white/10 p-6 sm:p-8"
        >
          <div className="md:col-span-6 space-y-2.5">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${current.badge}`}>
              Phase {current.num} · {current.label}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-white/75">{current.summary}</p>
          </div>

          <div className="md:col-span-6 space-y-2.5">
            {current.bullets.map((b) => (
              <div
                key={b}
                className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm font-medium text-white"
              >
                {b}
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
