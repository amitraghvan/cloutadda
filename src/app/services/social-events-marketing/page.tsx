import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EventTypeSelector } from "@/components/services/EventTypeSelector";
import { EventTimelineInteractive } from "@/components/services/EventTimelineInteractive";
import { ServiceCrossLinks } from "@/components/services/ServiceCrossLinks";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/structured-data";

const SERVICE_PATH = "/services/social-events-marketing";
const SERVICE_DESCRIPTION =
  "Discover Clout Adda's approach to brand activations, campus conclaves, creator gatherings and stadium-scale live brand experiences.";

export const metadata: Metadata = buildPageMetadata({
  title: "Social Events Marketing & Brand Experiences",
  description: SERVICE_DESCRIPTION,
  path: SERVICE_PATH,
  ogTitle: "Social Events Marketing & Brand Experiences | CLOUT ADDA®",
});

const CAPABILITIES = [
  { title: "Brand Activations & Pop-ups", desc: "Interactive experiential booths and tactile consumer touchpoints." },
  { title: "Campus Events", desc: "Youth conclaves, college fests, and university community summits." },
  { title: "Live Entertainment", desc: "Concert curation, stage coordination, and stadium-scale energy." },
  { title: "Creator Gatherings", desc: "Mixers, panels, and creator-brand networking forums." },
  { title: "Executive Summits", desc: "Keynote curation and dignified stage management for thought leaders." },
  { title: "On-Ground Coordination", desc: "Run-of-show, hospitality, artist liaison, and crowd logistics." },
  { title: "Audience Engagement", desc: "Pre-event anticipation and active on-site participation." },
  { title: "Event Content & Recap", desc: "Live coverage and post-event storytelling across digital feeds." },
];

export default function SocialEventsMarketingPage() {
  const documentedEvents = PORTFOLIO_LIST.slice(0, 4);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Social Events Marketing", path: SERVICE_PATH },
  ];

  const serviceSchema = buildServiceSchema({
    name: "Social Events Marketing & Brand Experiences",
    description: SERVICE_DESCRIPTION,
    path: SERVICE_PATH,
    category: "Event Marketing and Brand Activation Agency",
  });

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), serviceSchema]} />
      <PageHeader
        badge="Social Events & Activations"
        number="04"
        title="Create a Moment People"
        accentWord="Remember."
        description="From 30,000+ student stadium concerts to campus conclaves and brand activations, we connect live experiences with digital engagement."
        backHref="/services"
        backLabel="All Services"
        breadcrumbs={breadcrumbs}
        accentColor="pink"
        ctaHref="/contact?service=Social%20Events%20Marketing"
        ctaLabel="Let's Create Your Next Brand Experience"
        highlights={[
          "Campus Conclaves & Youth Fests",
          "Stadium Concerts & Artist Management",
          "Interactive Brand Activations & Pop-ups",
        ]}
        visual={
          <svg viewBox="0 0 88 88" className="h-16 w-16" fill="none" aria-hidden="true">
            <rect
              x="10"
              y="22"
              width="68"
              height="44"
              rx="12"
              fill="#FFFFFF"
              stroke="#050505"
              strokeWidth="2.5"
            />
            <path d="M32 22V66" stroke="#050505" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="56" cy="44" r="10" fill="#FFDB38" stroke="#050505" strokeWidth="2" />
          </svg>
        }
      />

      {/* Interactive Before / During / After Timeline */}
      <section id="activations" className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <EventTimelineInteractive />
        </div>
      </section>

      {/* What We Deliver */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <h2 className="text-secondary-display text-[#050505] mb-8">What We Deliver.</h2>
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((item, idx) => (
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

      {/* Interactive Event Format Explorer */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <EventTypeSelector />
        </div>
      </section>

      {/* Documented Events Gallery */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-secondary-display text-[#050505]">Documented Events.</h2>
            <Link href="/work" className="text-sm font-semibold text-[#E91E63] hover:underline">
              View All Work ↗
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {documentedEvents.map((ev) => (
              <Link
                key={ev.id}
                href={`/work/${ev.slug}`}
                className="group studio-card rounded-[24px] bg-white border border-[#E3E3E3] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#050505]">
                  <Image
                    src={ev.heroImage}
                    alt={`${ev.title} — ${ev.category} live event executed by Clout Adda`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold text-[#E91E63]">{ev.category}</span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#050505] group-hover:text-[#E91E63] transition-colors">
                      {ev.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#050505]">
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceCrossLinks
        currentSlug="social-events-marketing"
        featuredCaseStudySlugs={["coke-studio-bharat", "myntra-glamfest", "leadership-summit"]}
      />
      <HomeCtaSection />
    </>
  );
}
