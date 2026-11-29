import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CreatorFitSelector } from "@/components/services/CreatorFitSelector";
import { AnimatedCounter } from "@/components/animation/AnimatedCounter";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

export const metadata: Metadata = {
  title: "Influencer Marketing | Verified Voices & Cultural Fit",
  description:
    "500+ verified influencers and a 5,000+ creator pool. Connect with creators whose audience, content and tone match your brand objectives.",
  alternates: {
    canonical: "https://cloutadda.com/services/influencer-marketing",
  },
  openGraph: {
    title: "Influencer Marketing — CLOUT ADDA®",
    description:
      "The right creator can change the whole conversation. Discover vetted creator collaborations.",
    url: "https://cloutadda.com/services/influencer-marketing",
    type: "website",
  },
};

const DELIVERABLES = [
  {
    num: "01",
    title: "Creator Identification",
    desc: "Shortlisting voices from our 500+ verified roster and 5,000+ pan-India outreach pool.",
  },
  {
    num: "02",
    title: "Audience & Tone Vetting",
    desc: "Reviewing engagement health, audience demographics, and authentic brand alignment.",
  },
  {
    num: "03",
    title: "Creative Briefing & Contracting",
    desc: "Managing storylines, usage rights, deliverables, and clear timelines.",
  },
  {
    num: "04",
    title: "Publishing & Performance Review",
    desc: "Coordinated launches with transparent reporting on views, saves, and sentiment.",
  },
];

export default function InfluencerMarketingPage() {
  return (
    <>
      <PageHeader
        badge="Influencer Marketing"
        number="03"
        title="The Right Creator Changes the Whole"
        accentWord="Conversation."
        description="Finding an influencer is easy. Finding someone whose audience, voice, and credibility genuinely fit your brand takes real strategy."
        backHref="/services"
        backLabel="All Services"
        accentColor="yellow"
      />

      {/* Network Metrics */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[28px] bg-[#FFDB38] text-[#050505] p-8 sm:p-10 space-y-3">
            <span className="inline-block rounded-full bg-[#050505] px-3 py-1 text-xs font-semibold text-white">
              Vetted Exclusive Roster
            </span>
            <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
              <AnimatedCounter value={500} suffix="+" /> Verified Creators
            </div>
            <p className="text-sm sm:text-base text-[#050505]/80 leading-relaxed">
              Curated, vetted creators across 10+ core categories including Tech, Finance,
              Education, Fitness, Lifestyle, and Comedy.
            </p>
          </div>

          <div className="rounded-[28px] bg-white border border-[#E3E3E3] p-8 sm:p-10 space-y-3">
            <span className="inline-block rounded-full bg-[#F4F4F4] px-3 py-1 text-xs font-semibold text-[#050505]">
              Broader Outreach Network
            </span>
            <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#050505]">
              <AnimatedCounter value={5000} suffix="+" /> Influencer Pool
            </div>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              Pan-India talent network accessed for regional campaigns, campus ambassadorships, and
              broad awareness activations.
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <h2 className="text-section-display text-[#050505]">End-to-End Execution.</h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#050505] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>Request Creator Roster</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERABLES.map((item) => (
              <div
                key={item.num}
                className="studio-card rounded-[24px] bg-white border border-[#E3E3E3] p-7 flex flex-col justify-between"
              >
                <span className="text-xs font-bold text-[#E91E63]">{item.num}</span>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-bold text-[#050505]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#666666] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Selector */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <CreatorFitSelector />
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
