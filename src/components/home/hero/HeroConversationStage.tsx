"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BUBBLE_STATEMENTS = [
  "GOOD IDEAS TRAVEL.",
  "MAKE PEOPLE STOP.",
  "OWN THE MOMENT.",
];

export function HeroConversationStage() {
  const prefersReduced = useReducedMotion();
  const [messageIndex, setMessageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const interval = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % BUBBLE_STATEMENTS.length);
    }, 4800);
    return () => window.clearInterval(interval);
  }, [prefersReduced, isPaused]);

  const handleAdvance = () => {
    setMessageIndex((prev) => (prev + 1) % BUBBLE_STATEMENTS.length);
  };

  const currentMessage = BUBBLE_STATEMENTS[messageIndex]!;

  return (
    <motion.div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.24, ease: MOTION_EASE }}
      className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-5 sm:py-7"
    >
      <div className="hero-v2-float group relative w-full">
        {/* Subtle Pink Offset Depth Layer with Smooth Hover Transition */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-3.5 sm:translate-y-3.5 transition-transform duration-300 ease-out group-hover:translate-x-4 group-hover:translate-y-4 pointer-events-none"
        >
          <div className="h-full w-full rounded-[32px] sm:rounded-[38px] bg-[#F21B64] shadow-[0_24px_60px_rgba(242,27,100,0.25)] transition-shadow duration-300 group-hover:shadow-[0_28px_72px_rgba(242,27,100,0.36)]" />
          <svg
            width="48"
            height="36"
            viewBox="0 0 52 38"
            fill="none"
            className="absolute -bottom-6 left-10 sm:left-14"
          >
            <path d="M4 0C14 14 14 27 0 38C22 33 38 20 48 0H4Z" fill="#F21B64" />
          </svg>
        </div>

        {/* Clean White Tactile Speech Bubble */}
        <motion.button
          type="button"
          onClick={handleAdvance}
          aria-label={`Featured statement: ${currentMessage}. Click to view next statement.`}
          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.2, ease: MOTION_EASE }}
          className="relative z-10 flex min-h-[240px] sm:min-h-[275px] w-full flex-col justify-center rounded-[32px] sm:rounded-[38px] bg-white px-7 py-10 sm:px-10 sm:py-12 text-left shadow-[0_28px_64px_rgba(0,0,0,0.42)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F21B64]/70"
        >
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentMessage}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="block font-display text-[2rem] sm:text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#050505]"
              >
                {currentMessage}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Crisp Integrated Tail */}
          <svg
            width="48"
            height="36"
            viewBox="0 0 52 38"
            fill="none"
            aria-hidden="true"
            className="absolute -bottom-6 left-10 sm:left-14 pointer-events-none"
          >
            <path d="M4 0C14 14 14 27 0 38C22 33 38 20 48 0H4Z" fill="#FFFFFF" />
          </svg>

          {/* Yellow Quotation-Mark Accent */}
          <span
            aria-hidden="true"
            className="absolute -top-5 -right-2.5 sm:-top-6 sm:-right-3.5 inline-flex h-13 w-13 sm:h-15 sm:w-15 items-center justify-center rounded-full bg-[#FFD93D] text-[#050505] shadow-[0_12px_28px_rgba(0,0,0,0.3)] -rotate-6 transition-transform duration-300 group-hover:rotate-0"
          >
            <svg width="24" height="20" viewBox="0 0 26 22" fill="none">
              <path
                d="M1 12.2C1 7.2 4.3 3.5 9.2 2L10.3 4.8C7.6 5.8 6.2 7.5 6 9.8H10.2V19H1V12.2ZM14.8 12.2C14.8 7.2 18.1 3.5 23 2L24.1 4.8C21.4 5.8 20 7.5 19.8 9.8H24V19H14.8V12.2Z"
                fill="#050505"
              />
            </svg>
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
