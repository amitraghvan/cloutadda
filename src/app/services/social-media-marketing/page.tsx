import type { Metadata } from "next";
import { Instagram, Youtube, Linkedin } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContentFormatSelector } from "@/components/services/ContentFormatSelector";
import { ServiceCrossLinks } from "@/components/services/ServiceCrossLinks";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/structured-data";

const SERVICE_PATH = "/services/social-media-marketing";
const SERVICE_DESCRIPTION =
  "Explore Clout Adda's social media marketing approach across Instagram, YouTube and LinkedIn—strategy, short-form Reels, carousels and platform-native storytelling.";

export const metadata: Metadata = buildPageMetadata({
  title: "Social Media Marketing Agency",
  description: SERVICE_DESCRIPTION,
  path: SERVICE_PATH,
  ogTitle: "Social Media Marketing Agency | CLOUT ADDA®",
});

const DELIVERABLES = [
  { title: "Content Strategy", desc: "Defining voice, content pillars, and narrative direction." },
  { title: "Short-Form Reels", desc: "Hook-first vertical storytelling native to social feeds." },
  { title: "Swipeable Carousels", desc: "Structured visual breakdowns built for saves." },
  { title: "Brand Storytelling", desc: "Humanized stories showcasing makers and culture." },
  { title: "Platform-Native Content", desc: "Tailoring every format for Instagram, YouTube, and LinkedIn." },
  { title: "Campaign Creatives", desc: "Cohesive launch visuals and announcement assets." },
  { title: "Content Calendar & Planning", desc: "Consistent publishing cadence and topic balance." },
  { title: "Performance Review", desc: "Evaluating saves, shares, sentiment, and response." },
];

const WORKFLOW_STAGES = [
  { num: "01", title: "Audit & Voice", desc: "Review current feeds, audience expectations, and tone." },
  { num: "02", title: "Pillar Architecture", desc: "Structure monthly themes across formats and channels." },
  { num: "03", title: "Production & Copy", desc: "Script, shoot, design, and edit platform-ready stories." },
  { num: "04", title: "Publish & Refine", desc: "Engage communities and sharpen future content sprints." },
];

const WHY_IT_WORKS = [
  {
    title: "Consistency",
    desc: "Steady storytelling builds familiarity over time instead of sporadic campaign bursts.",
    bg: "bg-[#F8D1E0]",
  },
  {
    title: "Audience Relevance",
    desc: "Every piece speaks directly to what your audience cares about, not internal announcements.",
    bg: "bg-[#FFF2BF]",
  },
  {
    title: "Brand Recall",
    desc: "Distinctive visual identity and clear voice help people recognize your brand mid-scroll.",
    bg: "bg-[#BDF8EB]",
  },
  {
    title: "Platform-Native Communication",
    desc: "Instagram, YouTube, and LinkedIn each have their own rhythm—we design for each.",
    bg: "bg-white border border-[#E3E3E3]",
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
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Social Media Marketing", path: SERVICE_PATH },
  ];

  const serviceSchema = buildServiceSchema({
    name: "Social Media Marketing",
    description: SERVICE_DESCRIPTION,
    path: SERVICE_PATH,
    category: "Social Media Marketing Agency",
  });

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), serviceSchema]} />
      <PageHeader
        badge="Social Media Marketing"
        number="01"
        title="Your Brand Deserves More Than Another"
        accentWord="Post."
        description="We bring strategy, creative content and consistent storytelling together across Instagram, YouTube and LinkedIn so audiences actually stop, engage and remember your brand."
        backHref="/services"
        backLabel="All Services"
        breadcrumbs={breadcrumbs}
        accentColor="pink"
        ctaHref="/contact?service=Social%20Media%20Marketing"
        ctaLabel="Let's Build Your Social Presence"
        highlights={[
          "Instagram, YouTube & LinkedIn",
          "Reels, Carousels & Brand Storytelling",
          "Strategy, Production & Monthly Review",
        ]}
        visual={
          <svg viewBox="0 0 88 88" className="h-16 w-16" fill="none" aria-hidden="true">
            <rect
              x="12"
              y="10"
              width="48"
              height="64"
              rx="12"
              fill="#FFFFFF"
              stroke="#050505"
              strokeWidth="2.5"
            />
            <rect
              x="20"
              y="20"
              width="32"
              height="24"
              rx="6"
              fill="#FFDB38"
              stroke="#050505"
              strokeWidth="2"
            />
            <circle cx="66" cy="24" r="12" fill="#E91E63" stroke="#050505" strokeWidth="2.5" />
            <path d="M66 19V29M61 24H71" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        }
      />

      {/* What We Deliver */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="max-w-2xl mb-8">
            <h2 className="text-secondary-display text-[#050505]">What We Deliver.</h2>
            <p className="mt-2 text-body-copy text-[#666666]">
              A complete social content system built around clarity and consistency.
            </p>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERABLES.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="studio-card h-full rounded-[24px] bg-white border border-[#E3E3E3] p-6 flex flex-col justify-between">
                  <span className="inline-flex h-8 w-10 items-center justify-center rounded-xl bg-[#F8D1E0] text-xs font-bold text-[#050505]">
                    0{idx + 1}
                  </span>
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

      {/* Interactive Format Explorer */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <ContentFormatSelector />
        </div>
      </section>

      {/* From Content to Consistent Brand Presence */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <Reveal variant="fade-up">
            <div className="rounded-[28px] sm:rounded-[34px] bg-[#050505] text-white p-8 sm:p-12">
              <div className="max-w-2xl mb-8 space-y-2">
                <span className="inline-block rounded-full bg-[#E91E63] px-3.5 py-1 text-xs font-semibold text-white">
                  Process
                </span>
                <h2 className="text-secondary-display text-white">
                  From Content to Consistent Brand Presence.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {WORKFLOW_STAGES.map((st) => (
                  <div
                    key={st.num}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 space-y-3"
                  >
                    <span className="text-xs font-bold text-[#FFDB38]">{st.num}</span>
                    <h3 className="font-display text-xl font-bold text-white">{st.title}</h3>
                    <p className="text-sm text-white/75 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Platforms & Why It Works */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell space-y-12">
          <div>
            <h2 className="text-secondary-display text-[#050505] mb-8">Why It Works.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_IT_WORKS.map((card) => (
                <div
                  key={card.title}
                  className={`studio-card rounded-[24px] p-6 flex flex-col justify-between min-h-[180px] ${card.bg}`}
                >
                  <h3 className="font-display text-xl font-bold text-[#050505]">{card.title}</h3>
                  <p className="mt-3 text-sm text-[#050505]/80 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-secondary-display text-[#050505] mb-8">Core Platforms.</h2>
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
        </div>
      </section>

      <ServiceCrossLinks
        currentSlug="social-media-marketing"
        featuredCaseStudySlugs={["instaconfluence", "bizfluence-2"]}
      />
      <HomeCtaSection />
    </>
  );
}
