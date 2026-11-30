"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MOTION_EASE } from "@/components/motion/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TickerService {
  label: string;
  href: string;
  accent?: boolean;
}

const SERVICES_TICKER: TickerService[] = [
  { label: "CREATOR MARKETING", href: "/services/influencer-marketing" },
  { label: "CULTURE", href: "/services/pr-meme-marketing", accent: true },
  { label: "LIVE EXPERIENCES", href: "/services/social-events-marketing" },
  { label: "BRAND STRATEGY", href: "/services/social-media-marketing" },
];

function TickerTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center ${duplicate ? "hero-v2-ticker-dup" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {[0, 1].map((passIdx) => (
        <div
          key={passIdx}
          className={`flex items-center ${passIdx > 0 ? "hero-v2-ticker-dup" : ""}`}
          aria-hidden={passIdx > 0 || undefined}
        >
          {SERVICES_TICKER.map((item) => (
            <div
              key={`${item.label}-${duplicate ? "dup" : "main"}-${passIdx}`}
              className="flex items-center"
            >
              <Link
                href={item.href}
                tabIndex={duplicate || passIdx > 0 ? -1 : undefined}
                className={`font-display text-xs sm:text-sm font-bold tracking-[0.14em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F21B64] rounded-sm ${
                  item.accent
                    ? "text-[#F21B64] hover:text-white"
                    : "text-white/75 hover:text-[#F21B64]"
                }`}
              >
                {item.label}
              </Link>
              <span
                className="mx-6 sm:mx-8 text-white/25 text-xs select-none"
                aria-hidden="true"
              >
                /
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function HeroServicesTicker() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.42, ease: MOTION_EASE }}
      className="relative z-10 mt-8 sm:mt-10 pt-5 border-t border-white/10"
    >
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-[#050505] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[#050505] to-transparent"
          aria-hidden="true"
        />

        <nav
          aria-label="Clout Adda Capabilities"
          className="hero-v2-ticker-viewport py-0.5"
        >
          <div className="hero-v2-ticker-track">
            <TickerTrack />
            <TickerTrack duplicate />
          </div>
        </nav>
      </div>
    </motion.div>
  );
}
