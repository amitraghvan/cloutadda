"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DROP_MESSAGES = [
  "WAIT. WHO MADE THIS?",
  "THIS IS ACTUALLY GOOD.",
  "PUT THIS ON EVERY FEED.",
  "OKAY, THAT'S ICONIC.",
];

export function HeroConversationStage() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [messageIndex, setMessageIndex] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Scoped fine-pointer 2.5D parallax (zero React re-renders on hover)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 100, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 100, damping: 22 });

  const objectRotateY = useTransform(smoothX, [-1, 1], [-5, 5]);
  const objectRotateX = useTransform(smoothY, [-1, 1], [5, -5]);
  const accentShiftX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const accentShiftY = useTransform(smoothY, [-1, 1], [-7, 7]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    setIsFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const interval = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % DROP_MESSAGES.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [prefersReduced, isPaused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleDropClick = () => {
    setMessageIndex((prev) => (prev + 1) % DROP_MESSAGES.length);
    setPulseCount((prev) => prev + 1);
  };

  const currentMessage = DROP_MESSAGES[messageIndex]!;

  return (
    <motion.div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.93, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.25, ease: MOTION_EASE }}
      className="relative mx-auto flex w-full max-w-[460px] items-center justify-center py-6 sm:py-8 [perspective:1100px]"
    >
      {/* Single subtle architectural wireframe sweep behind the object */}
      <svg
        viewBox="0 0 460 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
      >
        <ellipse
          cx="230"
          cy="185"
          rx="195"
          ry="135"
          transform="rotate(-8 230 185)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Main Signature Creative Object: THE GROUP CHAT DROP */}
      <motion.div
        style={
          isFinePointer && !prefersReduced
            ? { rotateX: objectRotateX, rotateY: objectRotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="hero-v2-float relative w-full"
      >
        {/* Solid Pink Dimensional Back-Extrusion Silhouette (2.5D Depth Layer) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 pointer-events-none"
        >
          <div className="h-full w-full rounded-[34px] sm:rounded-[40px] bg-[#F21B64] shadow-[0_28px_70px_rgba(242,27,100,0.28)]" />
          <svg
            width="52"
            height="38"
            viewBox="0 0 52 38"
            fill="none"
            className="absolute -bottom-7 left-10 sm:left-14"
          >
            <path d="M4 0C14 14 14 27 0 38C22 33 38 20 48 0H4Z" fill="#F21B64" />
          </svg>
        </div>

        {/* Clickable Oversized Tactile Speech Sculpture */}
        <motion.button
          type="button"
          onClick={handleDropClick}
          aria-label={`Featured brand quote: ${currentMessage}. Press to view next message.`}
          whileHover={prefersReduced ? undefined : { scale: 1.018 }}
          whileTap={prefersReduced ? undefined : { scale: 0.965 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          className="group relative z-10 flex min-h-[250px] sm:min-h-[290px] w-full flex-col justify-center rounded-[34px] sm:rounded-[40px] bg-white px-7 py-10 sm:px-10 sm:py-12 text-left shadow-[0_30px_70px_rgba(0,0,0,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F21B64]/70"
        >
          {/* Single Oversized Message Display — Smooth Editorial Reveal */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentMessage}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -18 }}
                transition={{ duration: 0.5, ease: MOTION_EASE }}
                className="block font-display text-[2rem] sm:text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#050505]"
              >
                {currentMessage}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Integrated Matte White Sculptural Tail */}
          <svg
            width="52"
            height="38"
            viewBox="0 0 52 38"
            fill="none"
            aria-hidden="true"
            className="absolute -bottom-7 left-10 sm:left-14 pointer-events-none"
          >
            <path d="M4 0C14 14 14 27 0 38C22 33 38 20 48 0H4Z" fill="#FFFFFF" />
          </svg>

          {/* One Minimal Tactile Reaction Emblem Overlapping Top-Right Corner */}
          <motion.span
            key={pulseCount}
            aria-hidden="true"
            style={
              isFinePointer && !prefersReduced
                ? { x: accentShiftX, y: accentShiftY }
                : undefined
            }
            initial={pulseCount > 0 && !prefersReduced ? { scale: 1.28, rotate: -14 } : false}
            animate={{ scale: 1, rotate: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="absolute -top-5 -right-3 sm:-top-6 sm:-right-4 inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#FFD93D] text-[#050505] shadow-[0_14px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:rotate-6"
          >
            <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
              <path
                d="M1 12.2C1 7.2 4.3 3.5 9.2 2L10.3 4.8C7.6 5.8 6.2 7.5 6 9.8H10.2V19H1V12.2ZM14.8 12.2C14.8 7.2 18.1 3.5 23 2L24.1 4.8C21.4 5.8 20 7.5 19.8 9.8H24V19H14.8V12.2Z"
                fill="#050505"
              />
            </svg>
          </motion.span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
