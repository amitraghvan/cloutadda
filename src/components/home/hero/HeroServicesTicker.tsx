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
  { label: "SOCIAL MEDIA", href: "/services/social-media-marketing" },
  { label: "PR & MEME MARKETING", href: "/services/pr-meme-marketing", accent: true },
  { label: "INFLUENCER MARKETING", href: "/services/influencer-marketing" },
  { label: "LIVE EVENTS", href: "/services/social-events-marketing" },
  { label: "PODCASTING", href: "/services/podcasting" },
  { label: "BRAND EXPERIENCES", href: "/services", accent: true },
];

function TickerTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center ${duplicate ? "hero-v2-ticker-dup" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {SERVICES_TICKER.map((item) => (
        <div
          key={`${item.label}-${duplicate ? "dup" : "main"}`}
          className="flex items-center"
        >
          <Link
            href={item.href}
            tabIndex={duplicate ? -1 : undefined}
            className={`font-display text-xs sm:text-sm font-bold tracking-[0.12em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F21B64] rounded-sm ${
              item.accent
                ? "text-[#F21B64] hover:text-white"
                : "text-white/75 hover:text-[#F21B64]"
            }`}
          >
            {item.label}
          </Link>
          <span
            className="mx-5 sm:mx-7 text-white/25 text-xs select-none"
            aria-hidden="true"
          >
            /
          </span>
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
      transition={{ duration: 0.5, delay: 0.45, ease: MOTION_EASE }}
      className="relative z-10 mt-6 sm:mt-8 pt-5 border-t border-white/10"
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
          aria-label="Clout Adda Services"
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
