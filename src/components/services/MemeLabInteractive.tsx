"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";
import { getMemeLabCreativeIdea } from "@/data/memesData";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

const PERSONALITIES = [
  "Funny & playful",
  "Smart & witty",
  "Premium & subtle",
  "Bold & expressive",
];

const OBJECTIVES = [
  "Brand awareness",
  "Product launch",
  "Engagement",
  "Event promotion",
  "Brand storytelling",
];

const AUDIENCES = [
  "Students & young adults",
  "Working professionals",
  "Entrepreneurs",
  "General consumers",
];

export function MemeLabInteractive() {
  const [personality, setPersonality] = useState("Smart & witty");
  const [objective, setObjective] = useState("Brand awareness");
  const [audience, setAudience] = useState("Working professionals");

  const idea = getMemeLabCreativeIdea(personality, objective, audience);

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10 shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
      <div className="border-b border-[#E3E3E3] pb-6 mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#BDF8EB] px-3.5 py-1 text-xs font-bold text-[#050505]">
            <Sparkles className="h-3.5 w-3.5 text-[#E91E63]" />
            <span>Interactive Concept Matrix</span>
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">The Clout Meme Lab</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Choose your brand personality, goal, and audience below to update the creative direction
          instantly.
        </p>
      </div>

      {/* Parameter Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#E91E63]">01. Brand Personality</div>
          <div className="space-y-2">
            {PERSONALITIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPersonality(item)}
                className={`w-full text-left rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  personality === item
                    ? "bg-[#050505] text-white"
                    : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#050505]">02. Campaign Objective</div>
          <div className="space-y-2">
            {OBJECTIVES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setObjective(item)}
                className={`w-full text-left rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  objective === item
                    ? "bg-[#E91E63] text-white"
                    : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#050505]">03. Target Audience</div>
          <div className="space-y-2">
            {AUDIENCES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setAudience(item)}
                className={`w-full text-left rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  audience === item
                    ? "bg-[#BDF8EB] text-[#050505] ring-1 ring-[#050505]"
                    : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Updated Direction Result */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${personality}-${objective}-${audience}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between border-b border-[#E3E3E3] pb-3 gap-2">
            <span className="text-xs font-bold text-[#E91E63]">Recommended Creative Direction</span>
            <span className="text-xs font-medium text-[#666666]">
              {personality} · {objective} · {audience}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
              <span className="text-xs font-bold text-[#888888] block mb-1">Suggested Tone</span>
              <div className="text-sm font-semibold text-[#050505]">{idea.suggestedTone}</div>
            </div>
            <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
              <span className="text-xs font-bold text-[#888888] block mb-1">Suitable Format</span>
              <div className="text-sm font-semibold text-[#050505]">{idea.format}</div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#050505] text-white p-6">
            <span className="text-xs font-semibold text-[#FFDB38] block mb-2">
              Illustrative Campaign Angle
            </span>
            <div className="font-display text-xl sm:text-2xl font-bold leading-snug">
              &ldquo;{idea.sampleHeadline}&rdquo;
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-8">
              <span className="text-xs font-bold text-[#050505] block mb-1">
                Why This Direction Fits
              </span>
              <p className="text-sm text-[#666666] leading-relaxed">{idea.explanation}</p>
            </div>
            <div className="md:col-span-4 rounded-xl bg-[#FFF2BF] p-4 text-xs text-[#050505] space-y-1">
              <div className="font-bold inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#E91E63]" />
                <span>Brand-Safety Check</span>
              </div>
              <p className="leading-relaxed text-[#050505]/80">
                Calibrated to {audience.toLowerCase()} with formal brand sign-off before release.
              </p>
            </div>
          </div>

          <p className="text-[11px] text-[#888888]">
            Deterministic strategy preview mapping your selected brand inputs to illustrative meme
            directions.
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
