"use client";

import { motion } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroHeadline() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-6">
      {/* Single Editorial Brand Intro */}
      <motion.p
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: MOTION_EASE }}
        className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-white/55"
      >
        CLOUT ADDA® / CREATIVE CULTURE
      </motion.p>

      {/* Oversized Editorial Headline */}
      <h1 className="hero-v2-display text-white">
        <span className="block overflow-hidden pb-0.5">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: "105%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.72, delay: 0.16, ease: MOTION_EASE }}
            className="block"
          >
            YOUR BRAND.
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-0.5">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: "105%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.76, delay: 0.28, ease: MOTION_EASE }}
            className="block"
          >
            IN THE
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-1">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: "105%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.82, delay: 0.4, ease: MOTION_EASE }}
            className="block text-[#F21B64] whitespace-nowrap"
          >
            GROUP CHAT.
          </motion.span>
        </span>
      </h1>

      {/* Single Concise Supporting Sentence */}
      <motion.p
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.36, ease: MOTION_EASE }}
        className="text-base sm:text-lg text-white/70 max-w-[460px] leading-relaxed font-normal"
      >
        We make brands impossible to ignore through culture, creators and conversations.
      </motion.p>
    </div>
  );
}
