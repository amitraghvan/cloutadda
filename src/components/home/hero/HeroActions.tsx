"use client";

import { motion } from "framer-motion";
import { ActionButton } from "@/components/ui/ActionButton";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroActions() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.42, ease: MOTION_EASE }}
      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
    >
      <ActionButton
        href="/contact"
        variant="accent"
        size="lg"
        className="bg-[#F21B64] hover:bg-[#d91558]"
      >
        LET&apos;S TALK
      </ActionButton>
      <ActionButton href="/work" variant="white" size="lg">
        EXPLORE OUR WORK
      </ActionButton>
    </motion.div>
  );
}
