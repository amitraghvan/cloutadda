"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SOCIAL_CONTENT_FORMATS } from "@/data/servicesData";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";

export function ContentFormatSelector() {
  const [selectedFormat, setSelectedFormat] = useState(SOCIAL_CONTENT_FORMATS[0]!);

  return (
    <div className="rounded-[28px] border border-[#E3E3E3] bg-white p-7 sm:p-10 shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3E3E3] pb-6 mb-7">
        <div>
          <span className="inline-block rounded-full bg-[#F8D1E0] px-3.5 py-1 text-xs font-bold text-[#050505]">
            Interactive Explorer
          </span>
          <h3 className="mt-2.5 text-card-display text-[#050505]">Content Format Explorer</h3>
        </div>
        <p className="text-sm text-[#666666] max-w-sm">
          Select a format to explore how we tailor hooks and storytelling per platform.
        </p>
      </div>

      {/* Animated Tabs */}
      <div className="flex flex-wrap gap-2 mb-7" role="tablist" aria-label="Social content formats">
        {SOCIAL_CONTENT_FORMATS.map((fmt) => {
          const isSelected = selectedFormat.id === fmt.id;
          return (
            <button
              key={fmt.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedFormat(fmt)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63] ${
                isSelected ? "text-white" : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="social-format-tab"
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  className="absolute inset-0 rounded-full bg-[#E91E63]"
                />
              )}
              <span className="relative z-10">{fmt.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedFormat.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: MOTION_EASE }}
          className="rounded-2xl bg-[#F4F4F4] border border-[#E3E3E3] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E3E3] pb-4">
            <span className="text-xs font-bold text-[#E91E63]">{selectedFormat.platform}</span>
            <div className="flex flex-wrap gap-1.5">
              {selectedFormat.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white border border-[#E3E3E3] px-3 py-1 text-[11px] font-semibold text-[#666666]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#050505]">
            &ldquo;{selectedFormat.headline}&rdquo;
          </h4>

          <p className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-2xl">
            {selectedFormat.description}
          </p>

          <div className="rounded-xl bg-white border border-[#E3E3E3] p-5">
            <div className="text-xs font-bold text-[#050505] mb-1">Creative Direction</div>
            <p className="text-sm text-[#666666]">{selectedFormat.exampleAngle}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
