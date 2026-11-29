import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EventTypeSelector } from "@/components/services/EventTypeSelector";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

export const metadata: Metadata = {
  title: "Social Events Marketing | Live Experiences & Culture",
  description:
    "From college fests and campus activations to brand summits and live music festivals. We turn live gatherings into memorable brand moments.",
  alternates: {
    canonical: "https://cloutadda.com/services/social-events-marketing",
  },
  openGraph: {
    title: "Social Events Marketing — CLOUT ADDA®",
    description:
      "Don't just host an event. Create a cultural moment. Explore event amplification with Clout Adda.",
    url: "https://cloutadda.com/services/social-events-marketing",
    type: "website",
  },
};

const CAPABILITIES = [
  {
    title: "Concept & Theme Design",
    desc: "Stage aesthetics, brand booths, and attendee journeys that stand out.",
  },
  {
    title: "Campus & Youth Outreach",
    desc: "Student ambassador drives and digital hype that pack venues.",
  },
  {
    title: "Artist & Creator Booking",
    desc: "Talent curation, contracting, hospitality, and backstage coordination.",
  },
  {
    title: "Live Coverage & Afterglow",
    desc: "Real-time reels, press narratives, and recap content that extend reach online.",
  },
];

export default function SocialEventsMarketingPage() {
  return (
    <>
      <PageHeader
        badge="Social Events & Activations"
        number="04"
        title="Don't Just Host an Event. Create a"
        accentWord="Moment."
        description="From 30,000+ student stadium concerts to campus conclaves and brand pop-ups, we connect brands and audiences face-to-face."
        backHref="/services"
        backLabel="All Services"
        accentColor="pink"
      />

      {/* Event Arc + Stadium Showcase */}
      <section id="activations" className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-section-display text-[#050505]">
              Before, During, and After the Stage.
            </h2>
            <div className="space-y-3">
              {[
                {
                  phase: "01 · Pre-Event Anticipation",
                  desc: "Creator teasers, campus ambassadors, and ticketing momentum.",
                },
                {
                  phase: "02 · Live Energy",
                  desc: "Seamless stage production, VIP hospitality, and interactive brand zones.",
                },
                {
                  phase: "03 · Digital Afterglow",
                  desc: "Cinematic recap reels, UGC, and press highlights that travel far beyond the venue.",
                },
              ].map((item) => (
                <div
                  key={item.phase}
                  className="rounded-2xl bg-white border border-[#E3E3E3] p-5 space-y-1"
                >
                  <div className="text-xs font-bold text-[#E91E63]">{item.phase}</div>
                  <p className="text-sm text-[#666666]">{item.desc}</p>
                </div>
              ))}
            </div>
            <Link
              href="/work/coke-studio-bharat"
              className="inline-flex items-center gap-2 rounded-full bg-[#050505] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>See 30,000+ Crowd Case Study</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 rounded-[28px] overflow-hidden bg-white border border-[#E3E3E3] p-4">
            <div className="relative aspect-[16/11] rounded-[20px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop"
                alt="Live stadium concert activation"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pt-4 px-2 flex items-center justify-between text-xs font-semibold">
              <span className="text-[#666666]">Stadium &amp; Campus Experience</span>
              <span className="text-[#E91E63]">30,000+ Audiences</span>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <h2 className="text-section-display text-[#050505] mb-8">What We Handle.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES.map((item, idx) => (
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

      {/* Interactive Format Explorer */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <EventTypeSelector />
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
