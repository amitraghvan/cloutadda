import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Instagram, Youtube, Linkedin } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContentFormatSelector } from "@/components/services/ContentFormatSelector";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

export const metadata: Metadata = {
  title: "Social Media Marketing | Strategic Presence & Growth",
  description:
    "Strategy, content creation and growth across Instagram, YouTube and LinkedIn. We help your brand build a social presence with a clear voice.",
  alternates: {
    canonical: "https://cloutadda.com/services/social-media-marketing",
  },
  openGraph: {
    title: "Social Media Marketing — CLOUT ADDA®",
    description:
      "Your brand deserves more than another post. Elevate your feeds with platform-native storytelling.",
    url: "https://cloutadda.com/services/social-media-marketing",
    type: "website",
  },
};

const DELIVERABLES = [
  {
    title: "Social Media Strategy",
    description: "Narrative hooks, tone of voice, visual identity pillars, and growth goals.",
  },
  {
    title: "Audience & Competitor Research",
    description: "Uncovering subcultures and whitespace to anchor compelling content angles.",
  },
  {
    title: "Content Planning & Calendaring",
    description: "Balanced publishing cadence across educational, cultural, and product stories.",
  },
  {
    title: "Content Creation & Production",
    description: "Studio video, motion graphics, carousels, and copywriting built for retention.",
  },
  {
    title: "Platform-Specific Storytelling",
    description: "Tailoring core ideas natively for Instagram, YouTube, and LinkedIn.",
  },
  {
    title: "Performance & Growth Review",
    description: "Tracking saves, shares, reach velocity, and sentiment to guide every sprint.",
  },
];

const PLATFORMS = [
  {
    name: "Instagram",
    icon: Instagram,
    badge: "bg-[#E91E63] text-white",
    desc: "Visual aesthetic curation, vertical Reels, relatable culture commentary, and community conversation.",
  },
  {
    name: "YouTube",
    icon: Youtube,
    badge: "bg-[#050505] text-white",
    desc: "Algorithmic Shorts hooks, episodic storytelling, searchable video authority, and high dwell time.",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    badge: "bg-[#25E6C1] text-[#050505]",
    desc: "Executive positioning, swipeable carousels, company culture spotlights, and B2B trust.",
  },
];

export default function SocialMediaMarketingPage() {
  return (
    <>
      <PageHeader
        badge="Social Media Marketing"
        number="01"
        title="Your Brand Deserves More Than Another"
        accentWord="Post."
        description="We bring strategy, creative content and consistent storytelling together so audiences actually stop, engage, and remember your brand."
        backHref="/services"
        backLabel="All Services"
        accentColor="pink"
      />

      {/* Core Deliverables */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-section-display text-[#050505]">What We Deliver.</h2>
              <p className="mt-2 text-support-copy text-[#666666]">
                Full-stack social infrastructure built for compounding brand presence.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#050505] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>Discuss Your Social Goals</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DELIVERABLES.map((item, idx) => (
              <div
                key={item.title}
                className="studio-card rounded-[24px] bg-white border border-[#E3E3E3] p-7 flex flex-col justify-between"
              >
                <span className="inline-flex h-8 w-10 items-center justify-center rounded-xl bg-[#F4F4F4] text-xs font-bold text-[#E91E63]">
                  0{idx + 1}
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-bold text-[#050505]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#666666] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <h2 className="text-section-display text-[#050505] mb-8">Core Platforms.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLATFORMS.map((plt) => {
              const Icon = plt.icon;
              return (
                <div
                  key={plt.name}
                  className="studio-card rounded-[28px] bg-white border border-[#E3E3E3] p-8 space-y-4"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${plt.badge}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#050505]">{plt.name}</h3>
                  <p className="text-sm text-[#666666] leading-relaxed">{plt.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Format Explorer */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <ContentFormatSelector />
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
