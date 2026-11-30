"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic } from "lucide-react";
import { PODCAST_CONCEPTS } from "@/data/servicesData";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

export function PodcastConceptSelector() {
  const [selectedConcept, setSelectedConcept] = useState(PODCAST_CONCEPTS[0]!);

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10 shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3E3E3] pb-6 mb-7">
        <div>
          <span className="inline-block rounded-full bg-[#050505] px-3.5 py-1 text-xs font-semibold text-white">
            Show Formats
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">Podcast Concept Selector</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Explore branded podcast architectures built for leadership authority and social clips.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-7" role="tablist" aria-label="Podcast concepts">
        {PODCAST_CONCEPTS.map((concept) => {
          const isSelected = selectedConcept.id === concept.id;
          return (
            <button
              key={concept.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedConcept(concept)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isSelected ? "text-white" : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="podcast-concept-tab"
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className="absolute inset-0 rounded-full bg-[#E91E63]"
                />
              )}
              <span className="relative z-10">{concept.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedConcept.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: MOTION_EASE }}
          className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E3E3E3] pb-4 gap-3">
            <div>
              <span className="text-xs font-bold text-[#888888] block mb-0.5">
                Suggested Show Title
              </span>
              <div className="font-display text-2xl font-bold text-[#050505]">
                {selectedConcept.suggestedName}
              </div>
            </div>
            <div className="inline-flex self-start sm:self-auto items-center gap-2 rounded-full bg-[#050505] px-3.5 py-1.5 text-xs font-semibold text-white">
              <Mic className="h-3.5 w-3.5 text-[#25E6C1]" />
              <span>{selectedConcept.vibe}</span>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
            <span className="text-xs font-bold text-[#E91E63] block mb-1">Sample Episode Idea</span>
            <p className="text-sm sm:text-base text-[#050505] font-medium">
              &ldquo;{selectedConcept.sampleTopic}&rdquo;
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#E3E3E3] p-4">
            <span className="text-xs font-bold text-[#888888] block mb-1">
              Production &amp; Distribution
            </span>
            <p className="text-sm text-[#666666] leading-relaxed">{selectedConcept.format}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
