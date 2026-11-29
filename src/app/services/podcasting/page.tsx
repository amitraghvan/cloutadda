import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PodcastConceptSelector } from "@/components/services/PodcastConceptSelector";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

export const metadata: Metadata = {
  title: "Podcasting | Branded Audio-Visual Shows & Interviews",
  description:
    "Some stories deserve more than a scroll. We develop, produce and distribute branded video podcasts and secure guest spots.",
  alternates: {
    canonical: "https://cloutadda.com/services/podcasting",
  },
  openGraph: {
    title: "Podcasting — CLOUT ADDA®",
    description:
      "From concept and studio recording to viral shorts distribution and guest booking.",
    url: "https://cloutadda.com/services/podcasting",
    type: "website",
  },
};

const OFFERINGS = [
  {
    title: "Show Concept & Identity",
    desc: "Naming, set styling, sonic branding, and episodic structure built for your brand.",
  },
  {
    title: "4K Multi-Cam Studio Production",
    desc: "Broadcast-grade audio, lighting, and multi-angle recording in-studio or remotely.",
  },
  {
    title: "Shorts & Reels Repurposing",
    desc: "Turning every 45-minute conversation into 15+ vertical clips for YouTube and Instagram.",
  },
  {
    title: "Guest Booking & Distribution",
    desc: "Sourcing notable founders and creators, plus publishing across Spotify, Apple, and YouTube.",
  },
];

export default function PodcastingPage() {
  return (
    <>
      <PageHeader
        badge="Branded Podcasting"
        number="05"
        title="Some Stories Deserve More Than a"
        accentWord="Scroll."
        description="Podcasts give brands space to build authority and real conversations—while powering weeks of high-retention social clips."
        backHref="/services"
        backLabel="All Services"
        accentColor="dark"
      />

      {/* Core Offerings */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-section-display text-[#050505]">Full-Cycle Production.</h2>
              <p className="mt-2 text-support-copy text-[#666666]">
                From show concept and guest booking to 4K studio production and shorts distribution.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#050505] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>Start a Podcast Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFERINGS.map((item, idx) => (
              <div
                key={item.title}
                className="studio-card rounded-[24px] bg-white border border-[#E3E3E3] p-7 flex flex-col justify-between"
              >
                <span className="text-xs font-bold text-[#E91E63]">0{idx + 1}</span>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-bold text-[#050505]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#666666] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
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
