import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SERVICES_LIST } from "@/data/servicesData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildCanonicalUrl, buildPageMetadata } from "@/lib/seo-config";
import { ORGANIZATION_ID, buildBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Creative Agency Services | Social Media, PR & Creators",
  description:
    "Explore Clout Adda's five specialized practices: Social Media Marketing, PR & Meme Marketing, Influencer Marketing, Social Events Marketing, and Branded Podcasting.",
  path: "/services",
});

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
      "Show Concept & Identity",
      "Recording & Post-Production",
      "Vertical Clips & Guest Coordination",
    ],
    dark: true,
  },
};

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  const servicesCollectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Clout Adda Creative Agency Services",
    url: buildCanonicalUrl("/services"),
    publisher: { "@id": ORGANIZATION_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: SERVICES_LIST.map((srv, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: srv.title,
        url: buildCanonicalUrl(`/services/${srv.slug}`),
      })),
    },
  };

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), servicesCollectionSchema]} />
      <PageHeader
        badge="Services"
        title="Good Ideas Deserve Great"
        accentWord="Execution."
        description="Whether you want to build social presence, collaborate with vetted creators, spark internet conversations, or host unforgettable live experiences—here is how we work."
        backHref="/"
        backLabel="Back to Home"
        breadcrumbs={breadcrumbs}
        highlights={[
          "Social Media, PR & Meme Marketing",
          "500+ Verified Category Creators",
          "Live Events, Activations & Branded Podcasts",
        ]}
        ctaHref="/contact"
        ctaLabel="Start a Project"
        stickerNote="5 core practices ✦"
      />

      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <StaggerGroup className="space-y-6">
            {SERVICES_LIST.map((srv) => {
              const style =
                SERVICE_CARD_STYLES[srv.id] ?? SERVICE_CARD_STYLES["social-events-marketing"]!;
              const isDarkCard = !!style.dark;

              return (
                <StaggerItem key={srv.id}>
                  <div
                    className={`group studio-card rounded-[28px] sm:rounded-[32px] border p-8 sm:p-11 ${style.bg}`}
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
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
