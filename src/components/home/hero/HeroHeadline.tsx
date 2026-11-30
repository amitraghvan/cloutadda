"use client";

import { motion } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroHeadline() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-6">
      {/* Single Editorial Brand Eyebrow */}
      <motion.p
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
        className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-white/55"
      >
        CLOUT ADDA® / CREATIVE AGENCY
      </motion.p>

      {/* Bold 2-Line Editorial Headline */}
      <h1 className="hero-v2-display text-white">
        <span className="block overflow-hidden pb-1">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: "105%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.68, delay: 0.16, ease: MOTION_EASE }}
            className="block sm:whitespace-nowrap"
          >
            MAKE YOUR BRAND
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-1">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: "105%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.74, delay: 0.28, ease: MOTION_EASE }}
            className="block text-[#F21B64] sm:whitespace-nowrap"
          >
            PART OF CULTURE.
          </motion.span>
        </span>
      </h1>

      {/* Single Concise Supporting Description */}
      <motion.p
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.36, ease: MOTION_EASE }}
        className="text-base sm:text-lg text-white/70 max-w-[490px] leading-relaxed font-normal"
      >
        We build brand relevance through creators, culture and experiences that people remember.
      </motion.p>
    </div>
  );
}
