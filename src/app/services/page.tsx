import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SERVICES_LIST } from "@/data/servicesData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

export const metadata: Metadata = {
  title: "Our Services | Creative, Creator & Culture Practices",
  description:
    "Explore Clout Adda's specialized practices: Social Media Marketing, PR & Meme Marketing, Influencer Marketing, Social Events Marketing, and Branded Podcasting.",
  alternates: {
    canonical: "https://cloutadda.com/services",
  },
  openGraph: {
    title: "Services — CLOUT ADDA®",
    description: "Explore Clout Adda's specialized agency practices for culture-driven brands.",
    url: "https://cloutadda.com/services",
    type: "website",
  },
};

const SERVICE_CARD_STYLES: Record<
  string,
  { bg: string; badge: string; text: string; muted: string; highlights: string[]; dark?: boolean }
> = {
  "social-media-marketing": {
    bg: "bg-[#F8D1E0] text-[#050505] border-transparent",
    badge: "bg-white/85 text-[#050505]",
    text: "text-[#050505]",
    muted: "text-[#050505]/75",
    highlights: [
      "Content Strategy & Calendaring",
      "Short-Form Reels & Carousels",
      "Instagram, YouTube & LinkedIn",
    ],
  },
  "pr-meme-marketing": {
    bg: "bg-[#FFF2BF] text-[#050505] border-transparent",
    badge: "bg-white/85 text-[#050505]",
    text: "text-[#050505]",
    muted: "text-[#050505]/75",
    highlights: [
      "Brand-Fit Meme Creation",
      "48-Hour Trend Agility",
      "Earned Media & PR Storytelling",
    ],
  },
  "influencer-marketing": {
    bg: "bg-[#BDF8EB] text-[#050505] border-transparent",
    badge: "bg-white/85 text-[#050505]",
    text: "text-[#050505]",
    muted: "text-[#050505]/75",
    highlights: [
      "500+ Verified Creators",
      "Audience & Tone Vetting",
      "End-to-End Campaign Execution",
    ],
  },
  "social-events-marketing": {
    bg: "bg-white text-[#050505] border-[#E3E3E3]",
    badge: "bg-[#F4F4F4] text-[#050505]",
    text: "text-[#050505]",
    muted: "text-[#666666]",
    highlights: [
      "Campus & Youth Conclaves",
      "Live Concerts & Brand Pop-Ups",
      "Artist Booking & Stage Run-of-Show",
    ],
  },
  podcasting: {
    bg: "bg-[#050505] text-white border-transparent",
    badge: "bg-white/15 text-white",
    text: "text-white",
    muted: "text-white/75",
    highlights: [
      "Show Concept & Sonic Identity",
      "4K Multi-Cam Studio Production",
      "Vertical Shorts & Guest Booking",
    ],
    dark: true,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Services"
        title="Good Ideas Deserve Great"
        accentWord="Execution."
        description="Whether you want to grow social presence, work with vetted creators, spark internet conversations, or launch unforgettable live events—here is how we help."
        backHref="/"
        backLabel="Back to Home"
      />

      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell space-y-6">
          {SERVICES_LIST.map((srv) => {
            const style =
              SERVICE_CARD_STYLES[srv.id] ?? SERVICE_CARD_STYLES["social-events-marketing"]!;
            const isDarkCard = !!style.dark;

            return (
              <div
                key={srv.id}
                className={`studio-card rounded-[28px] sm:rounded-[32px] border p-8 sm:p-12 ${style.bg}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold ${style.badge}`}
                    >
                      {srv.number} · Service Practice
                    </span>

                    <h2 className={`text-secondary-display ${style.text}`}>{srv.title}</h2>

                    <p className={`text-body-copy max-w-2xl ${style.muted}`}>
                      {srv.shortDescription}
                    </p>

                    <div className="pt-2">
                      <Link
                        href={`/services/${srv.slug}`}
                        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                          isDarkCard
                            ? "bg-white text-[#050505] hover:bg-[#FFDB38]"
                            : "bg-[#050505] text-white hover:bg-[#E91E63]"
                        }`}
                      >
                        <span>Explore {srv.title}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div
                      className={`rounded-2xl p-6 space-y-3 ${
                        isDarkCard
                          ? "bg-white/10 border border-white/15"
                          : srv.id === "social-events-marketing"
                            ? "bg-[#F4F4F4] border border-[#E3E3E3]"
                            : "bg-white/85 border border-white"
                      }`}
                    >
                      <div
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isDarkCard ? "text-white/75" : "text-[#050505]/65"
                        }`}
                      >
                        Core Capabilities
                      </div>
                      {style.highlights.map((hl) => (
                        <div key={hl} className="flex items-center gap-2.5 text-sm font-medium">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              isDarkCard ? "text-[#25E6C1]" : "text-[#E91E63]"
                            }`}
                          />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
