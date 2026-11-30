import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PodcastConceptSelector } from "@/components/services/PodcastConceptSelector";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Podcasting | Branded Audio-Visual Shows & Interviews",
  description:
    "Turn conversations into content that travels. We help plan, produce, repurpose and distribute branded video podcasts and guest placements.",
  alternates: {
    canonical: "https://cloutadda.com/services/podcasting",
  },
  openGraph: {
    title: "Podcasting — CLOUT ADDA®",
    description:
      "Turn conversations into content that travels. Branded podcasts from concept to shorts distribution.",
    url: "https://cloutadda.com/services/podcasting",
    type: "website",
  },
};

const PROCESS_TIMELINE = [
  { step: "01", title: "Concept Development", desc: "Show positioning, naming, and format design." },
  { step: "02", title: "Show Direction", desc: "Episode themes, question arcs, and visual identity." },
  { step: "03", title: "Guest & Recording", desc: "Guest coordination and structured audio-video capture." },
  { step: "04", title: "Content Repurposing", desc: "Cutting long conversations into vertical shorts and clips." },
  { step: "05", title: "Distribution", desc: "Publishing across YouTube, audio feeds, and social channels." },
];

const DELIVERABLES = [
  {
    title: "Concept & Show Identity",
    desc: "Developing branded podcast formats, episode structures, and visual identity.",
  },
  {
    title: "Guest Coordination",
    desc: "Identifying, inviting, and preparing founders, creators, and industry voices.",
  },
  {
    title: "Production & Editing",
    desc: "Coordinating recording, pacing edits, and polished audio-visual storytelling.",
  },
  {
    title: "Multi-Format Repurposing",
    desc: "Turning each long-form episode into vertical Reels, Shorts, and social clips.",
  },
];

export default function PodcastingPage() {
  return (
    <>
      <PageHeader
        badge="Branded Podcasting"
        number="05"
        title="Turn Conversations Into Content That"
        accentWord="Travels."
        description="Podcasts give brands room for deeper conversations and leadership storytelling—while fueling weeks of shareable short-form clips."
        backHref="/services"
        backLabel="All Services"
        accentColor="dark"
        ctaHref="/contact?service=Branded%20Podcasting"
        ctaLabel="Start a Podcast Project"
        highlights={[
          "Show Concept & Direction",
          "Guest Coordination & Recording",
          "Clips Repurposing & Distribution",
        ]}
        visual={
          <svg viewBox="0 0 88 88" className="h-16 w-16" fill="none" aria-hidden="true">
            <rect
              x="34"
              y="14"
              width="20"
              height="34"
              rx="10"
              fill="#E91E63"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <path
              d="M24 40C24 51.046 32.954 60 44 60C55.046 60 64 51.046 64 40"
              stroke="#25E6C1"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M44 60V74M32 74H56" stroke="#FFDB38" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        }
      />

      {/* Podcast Process Timeline */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <Reveal variant="fade-up">
            <div className="rounded-[28px] sm:rounded-[34px] bg-[#050505] text-white p-8 sm:p-12">
              <div className="max-w-2xl mb-8">
                <span className="inline-block rounded-full bg-[#25E6C1] px-3.5 py-1 text-xs font-bold text-[#050505]">
                  Podcast Workflow
                </span>
                <h2 className="mt-3 text-secondary-display text-white">
                  From First Conversation to Multi-Channel Distribution.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {PROCESS_TIMELINE.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 space-y-2"
                  >
                    <span className="text-xs font-bold text-[#FFDB38]">{item.step}</span>
                    <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <h2 className="text-secondary-display text-[#050505] mb-8">What We Deliver.</h2>
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERABLES.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="studio-card h-full rounded-[24px] bg-white border border-[#E3E3E3] p-6 flex flex-col justify-between">
                  <span className="text-xs font-bold text-[#E91E63]">0{idx + 1}</span>
                  <div className="mt-5">
                    <h3 className="font-display text-lg font-bold text-[#050505]">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-[#666666] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Interactive Concept Selector */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <PodcastConceptSelector />
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
