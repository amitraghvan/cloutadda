"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { ActionButton } from "@/components/ui/ActionButton";
import { MOTION_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const INTERACTIVE_PILLARS = [
  {
    id: "strategy",
    name: "Strategy",
    pillBg: "bg-[#F8D1E0] text-[#050505]",
    title: "Strategy Rooted in Cultural Truth",
    description:
      "Before producing a single post, we study your audience, category tension, and cultural positioning so every campaign has a clear reason to exist.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop",
    caption: "Audience Research & Brand Positioning",
    href: "/services/social-media-marketing",
  },
  {
    id: "content",
    name: "Content",
    pillBg: "bg-[#BDF8EB] text-[#050505]",
    title: "Stories Built for Modern Feeds",
    description:
      "Short-form reels, swipeable carousels, and conversational formats designed for real human attention rather than skippable ad templates.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
    caption: "Platform-Native Content Production",
    href: "/services/social-media-marketing",
  },
  {
    id: "creators",
    name: "Creators",
    pillBg: "bg-[#FFF2BF] text-[#050505]",
    title: "Voices Audiences Actually Trust",
    description:
      "Connecting your brand with 500+ vetted creators across 10+ verticals—matching tone, audience relevance, and credibility over vanity follower counts.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
    caption: "500+ Verified Category Creators",
    href: "/services/influencer-marketing",
  },
  {
    id: "culture",
    name: "Culture",
    pillBg: "bg-[#F8D1E0] text-[#050505]",
    title: "Wit, Timing & Earned Conversation",
    description:
      "Relatable memes and timely PR narratives evaluated through our 5-point brand-safety filter so your brand joins conversations naturally.",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    caption: "Strategic Meme & PR Storytelling",
    href: "/services/pr-meme-marketing",
  },
  {
    id: "experiences",
    name: "Experiences",
    pillBg: "bg-[#050505] text-white",
    title: "Moments That Live Off-Screen Too",
    description:
      "From campus conclaves and founder summits to 30,000+ student stadium stages, turning physical gatherings into lasting brand equity.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
    caption: "Live Activations & Stadium Stages",
    href: "/services/social-events-marketing",
  },
];

export function WhoWeAreSection() {
  const [activeId, setActiveId] = useState(INTERACTIVE_PILLARS[0]!.id);
  const current =
    INTERACTIVE_PILLARS.find((p) => p.id === activeId) ?? INTERACTIVE_PILLARS[0]!;

  return (
    <section className="py-14 sm:py-20 bg-[#F4F4F4]" aria-label="About Clout Adda">
      <div className="page-shell">
        <Reveal variant="fade-up">
          <div className="rounded-[28px] sm:rounded-[36px] bg-white border border-[#E3E3E3] p-7 sm:p-12 lg:p-14 shadow-[0_8px_28px_rgba(0,0,0,0.04)]">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
                Who We Are
              </span>

              <h2 className="text-section-display text-[#050505]">
                Culture Moves People. We Make Brands Part of It.
              </h2>

              <p className="text-body-copy text-[#666666] max-w-2xl mx-auto">
                {COMPANY_INFO.manifesto.copy}
              </p>
            </div>

            {/* Interactive Five-Pillar Selector */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {INTERACTIVE_PILLARS.map((pillar) => {
                const isActive = pillar.id === activeId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E91E63] ${
                      isActive
                        ? "text-white"
                        : "bg-[#F4F4F4] text-[#050505] hover:bg-[#E3E3E3]/70"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="who-pillar-pill"
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-full bg-[#050505] -z-0"
                      />
                    )}
                    <span className="relative z-10">{pillar.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Split Content & Image Reveal */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] rounded-[24px] overflow-hidden border border-[#E3E3E3] bg-[#050505]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.caption}
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.4, ease: MOTION_EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-[#050505] shadow-sm">
                  {current.caption}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-[24px] bg-[#F4F4F4] p-7 sm:p-8 flex flex-col justify-between min-h-[290px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                    className="space-y-3"
                  >
                    <span
                      className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold ${current.pillBg}`}
                    >
                      {current.name} Pillar
                    </span>
                    <h3 className="text-card-display text-[#050505]">{current.title}</h3>
                    <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
                      {current.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E3E3] mt-6">
                  <ActionButton href="/about" variant="primary" size="sm">
                    About Clout Adda
                  </ActionButton>
                  <Link
                    href={current.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#E91E63] hover:underline"
                  >
                    <span>Explore {current.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
