import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CreatorFitSelector } from "@/components/services/CreatorFitSelector";
import { AnimatedCounter } from "@/components/animation/AnimatedCounter";
import { FaqAccordion, type FaqItem } from "@/components/services/FaqAccordion";
import { ServiceCrossLinks } from "@/components/services/ServiceCrossLinks";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from "@/lib/structured-data";

const SERVICE_PATH = "/services/influencer-marketing";
const SERVICE_DESCRIPTION =
  "Explore creator discovery, audience alignment and end-to-end influencer campaign coordination across Clout Adda's 500+ verified creators and 5,000+ outreach pool.";

export const metadata: Metadata = buildPageMetadata({
  title: "Influencer Marketing Agency",
  description: SERVICE_DESCRIPTION,
  path: SERVICE_PATH,
  ogTitle: "Influencer Marketing Agency | CLOUT ADDA®",
});

const DELIVERABLES = [
  { num: "01", title: "Creator Discovery", desc: "Mapping relevant voices from our 500+ verified roster and 5,000+ network." },
  { num: "02", title: "Creator Shortlisting", desc: "Curating profiles matched to campaign goals and category authority." },
  { num: "03", title: "Category Alignment", desc: "Matching niche verticals across Tech, Finance, Education, Fitness, and Lifestyle." },
  { num: "04", title: "Audience Relevance", desc: "Checking follower demographics and comment engagement quality." },
  { num: "05", title: "Campaign Briefing", desc: "Clear narrative direction that preserves each creator's natural voice." },
  { num: "06", title: "Collaboration Coordination", desc: "Contracting, timelines, and usage approvals managed end to end." },
  { num: "07", title: "Creator Content Management", desc: "Pre-publish brand alignment checks and feedback cycles." },
  { num: "08", title: "Campaign Reporting", desc: "Post-campaign review of views, saves, sentiment, and outcomes." },
];

const LIFECYCLE = [
  { step: "01", name: "Discover", desc: "Map category creators & niche voices" },
  { step: "02", name: "Evaluate", desc: "Verify audience fit & tone safety" },
  { step: "03", name: "Match", desc: "Pair brand brief with right creator" },
  { step: "04", name: "Coordinate", desc: "Brief, approve & publish smoothly" },
  { step: "05", name: "Review", desc: "Evaluate response & campaign outcomes" },
];

const INFLUENCER_FAQS: FaqItem[] = [
  {
    question: "How does Clout Adda select creators for a brand?",
    answer:
      "We look beyond follower count. Every creator shortlist is evaluated on audience relevance, content tone, category credibility, and natural brand fit.",
  },
  {
    question: "What is the difference between the 500+ verified creators and 5,000+ pool?",
    answer:
      "The 500+ figure refers to vetted creators across 10+ specialized verticals we work with closely; the 5,000+ pool represents our broader pan-India outreach network for wider campaigns.",
  },
  {
    question: "Can brands review creator scripts and content before posting?",
    answer:
      "Yes. All creative briefs, concepts, and deliverables go through brand approval prior to publishing.",
  },
  {
    question: "Do you handle coordination and timelines end to end?",
    answer:
      "Yes. We manage creator outreach, shortlisting, briefing, content review cycles, publishing alignment, and post-campaign reporting.",
  },
];

export default function InfluencerMarketingPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Influencer Marketing", path: SERVICE_PATH },
  ];

  const serviceSchema = buildServiceSchema({
    name: "Influencer Marketing",
    description: SERVICE_DESCRIPTION,
    path: SERVICE_PATH,
    category: "Influencer Marketing Agency",
  });

  const faqSchema = buildFaqSchema(INFLUENCER_FAQS);

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), serviceSchema, faqSchema]} />
      <PageHeader
        badge="Influencer Marketing"
        number="03"
        title="Find the Right Voices for Your"
        accentWord="Brand."
        description="Finding an influencer is easy. Finding someone whose audience, tone, and credibility genuinely fit your brand takes deliberate curation."
        backHref="/services"
        backLabel="All Services"
        breadcrumbs={breadcrumbs}
        accentColor="yellow"
        ctaHref="/contact?service=Influencer%20Marketing"
        ctaLabel="Request Creator Shortlist"
        highlights={[
          "500+ Verified Category Creators",
          "5,000+ Broader Outreach Network",
          "Audience Fit Over Vanity Followers",
        ]}
        visual={
          <svg viewBox="0 0 88 88" className="h-16 w-16" fill="none" aria-hidden="true">
            <circle cx="44" cy="30" r="13" fill="#FFFFFF" stroke="#050505" strokeWidth="2.5" />
            <path
              d="M22 68C22 55.85 31.85 46 44 46C56.15 46 66 55.85 66 68"
              fill="#FFDB38"
              stroke="#050505"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="66" cy="24" r="9" fill="#E91E63" stroke="#050505" strokeWidth="2" />
            <path
              d="M62.5 24L65 26.5L69.5 21.5"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
      />

      {/* Verified Network Proof */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[28px] bg-[#FFF2BF] text-[#050505] p-8 sm:p-10 space-y-3">
            <span className="inline-block rounded-full bg-[#050505] px-3.5 py-1 text-xs font-semibold text-white">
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
            <span className="inline-block rounded-full bg-[#F4F4F4] px-3.5 py-1 text-xs font-semibold text-[#050505]">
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

      {/* Collaboration Lifecycle */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <Reveal variant="fade-up">
            <div className="rounded-[28px] sm:rounded-[34px] bg-[#050505] text-white p-8 sm:p-12">
              <div className="max-w-2xl mb-8">
                <span className="inline-block rounded-full bg-[#FFDB38] px-3.5 py-1 text-xs font-bold text-[#050505]">
                  Collaboration Lifecycle
                </span>
                <h2 className="mt-3 text-secondary-display text-white">
                  Discover → Evaluate → Match → Coordinate → Review
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {LIFECYCLE.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 space-y-2"
                  >
                    <span className="text-xs font-bold text-[#25E6C1]">{item.step}</span>
                    <h3 className="font-display text-xl font-bold text-white">{item.name}</h3>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What We Deliver */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <h2 className="text-secondary-display text-[#050505] mb-8">What We Deliver.</h2>
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERABLES.map((item) => (
              <StaggerItem key={item.num}>
                <div className="studio-card h-full rounded-[24px] bg-white border border-[#E3E3E3] p-6 flex flex-col justify-between">
                  <span className="text-xs font-bold text-[#E91E63]">{item.num}</span>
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

      {/* Interactive Category Explorer */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <CreatorFitSelector />
        </div>
      </section>

      {/* Influencer FAQs */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell max-w-3xl">
          <h2 className="text-secondary-display text-[#050505] mb-8 text-center">
            Influencer Campaign FAQs
          </h2>
          <FaqAccordion items={INFLUENCER_FAQS} />
        </div>
      </section>

      <ServiceCrossLinks
        currentSlug="influencer-marketing"
        featuredCaseStudySlugs={["instaconfluence", "myntra-glamfest"]}
      />
      <HomeCtaSection />
    </>
  );
}
