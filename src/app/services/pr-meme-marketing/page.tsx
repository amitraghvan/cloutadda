import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { MemeWallSection } from "@/components/home/MemeWallSection";
import { MemeLabInteractive } from "@/components/services/MemeLabInteractive";
import { FaqAccordion } from "@/components/services/FaqAccordion";
import { ServiceCrossLinks } from "@/components/services/ServiceCrossLinks";
import {
  MEME_MARKETING_CHECKS,
  MEME_MARKETING_BENEFITS,
  MEME_MARKETING_FAQS,
} from "@/data/servicesData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from "@/lib/structured-data";

const SERVICE_PATH = "/services/pr-meme-marketing";
const SERVICE_DESCRIPTION =
  "Discover how Clout Adda combines internet culture, strategic meme marketing and brand-safe PR storytelling to help brands join conversations people already care about.";

export const metadata: Metadata = buildPageMetadata({
  title: "PR & Meme Marketing Agency",
  description: SERVICE_DESCRIPTION,
  path: SERVICE_PATH,
  ogTitle: "PR & Meme Marketing Agency | CLOUT ADDA®",
});

const SAFEGUARDS = [
  "Audience sensitivity and regional cultural nuances",
  "Brand reputation and category regulatory checks",
  "Copyright and asset usage verification",
  "100% formal brand approval prior to publishing",
];

export default function PrMemeMarketingPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "PR & Meme Marketing", path: SERVICE_PATH },
  ];

  const serviceSchema = buildServiceSchema({
    name: "PR & Meme Marketing",
    description: SERVICE_DESCRIPTION,
    path: SERVICE_PATH,
    category: "PR and Meme Marketing Agency",
  });

  const faqSchema = buildFaqSchema(MEME_MARKETING_FAQS);

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), serviceSchema, faqSchema]} />
      <PageHeader
        badge="PR & Meme Marketing"
        number="02"
        title="Your Brand Should Be Part of the"
        accentWord="Conversation."
        description="People scroll past traditional promotion every day. A relatable idea, timely meme, or earned story can make them stop."
        backHref="/services"
        backLabel="All Services"
        breadcrumbs={breadcrumbs}
        accentColor="cyan"
        ctaHref="/contact?service=PR%20%26%20Meme%20Marketing"
        ctaLabel="Start a PR & Meme Campaign"
        highlights={[
          "5-Point Brand-Safety Trend Filter",
          "Original Meme Concepts & PR Narratives",
          "100% Brand Sign-Off Before Publishing",
        ]}
        visual={
          <svg viewBox="0 0 88 88" className="h-16 w-16" fill="none" aria-hidden="true">
            <path
              d="M12 20C12 14.477 16.477 10 22 10H66C71.523 10 76 14.477 76 20V50C76 55.523 71.523 60 66 60H36L20 74V60H22C16.477 60 12 55.523 12 50V20Z"
              fill="#FFFFFF"
              stroke="#050505"
              strokeWidth="2.5"
            />
            <circle cx="32" cy="35" r="4.5" fill="#E91E63" />
            <circle cx="44" cy="35" r="4.5" fill="#25E6C1" />
            <circle cx="56" cy="35" r="4.5" fill="#050505" />
          </svg>
        }
      />

      {/* Clarity Comparison */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block rounded-full bg-[#050505] px-3.5 py-1 text-xs font-semibold text-white">
              How It Works
            </span>
            <h2 className="text-secondary-display text-[#050505]">
              What Is Strategic Meme &amp; PR Marketing?
            </h2>
            <p className="text-body-copy text-[#666666]">
              It blends relatable everyday situations, sharp brand voice, and earned media
              storytelling so your brand participates naturally in conversations people already enjoy.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-[24px] bg-white border border-[#E3E3E3] p-6">
              <span className="inline-block rounded-full bg-[#F4F4F4] px-3 py-1 text-xs font-semibold text-[#888888] mb-3">
                Traditional Promotion (Scrolled Past)
              </span>
              <p className="font-display text-lg font-bold text-[#050505]">
                &ldquo;Try our new product today for maximum productivity.&rdquo;
              </p>
            </div>

            <div className="rounded-[24px] bg-[#BDF8EB] text-[#050505] p-6">
              <span className="inline-block rounded-full bg-[#050505] px-3 py-1 text-xs font-semibold text-white mb-3">
                Relatable Meme Direction (Shared)
              </span>
              <p className="font-display text-lg font-bold">
                &ldquo;When you spend 4 hours fixing a spreadsheet only to realize our 1-click tool
                existed the whole time.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Module 1: The Clout Meme Lab */}
      <section id="meme-lab" className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <MemeLabInteractive />
        </div>
      </section>

      {/* Interactive Module 2: 5-Point Brand-Safe Trend Framework */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell space-y-12">
          <div className="rounded-[32px] bg-[#050505] text-white p-8 sm:p-12">
            <div className="max-w-2xl mb-8">
              <span className="inline-block rounded-full bg-[#FFDB38] px-3.5 py-1 text-xs font-bold text-[#050505]">
                5-Point Trend Filter
              </span>
              <h2 className="mt-3 text-secondary-display text-white">
                Trending Doesn&apos;t Always Mean Relevant.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/70">
                Every prospective meme or cultural hook passes through five checks before going
                live.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MEME_MARKETING_CHECKS.map((check) => (
                <div
                  key={check.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 space-y-2 hover:border-[#25E6C1]/60 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-white">{check.title}</h3>
                    <span className="text-xs font-bold text-[#25E6C1]">{check.number}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#FFDB38]">{check.question}</p>
                  <p className="text-sm text-white/75 leading-relaxed">{check.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why It Works */}
          <div>
            <h2 className="text-secondary-display text-[#050505] mb-8">Why It Works.</h2>
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MEME_MARKETING_BENEFITS.map((benefit) => (
                <StaggerItem key={benefit.number}>
                  <div className="studio-card h-full rounded-[24px] bg-white border border-[#E3E3E3] p-7">
                    <span className="inline-block rounded-full bg-[#F8D1E0] px-3 py-1 text-xs font-bold text-[#050505]">
                      {benefit.number}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#050505]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Interactive Module 3: Illustrative Conversation Concepts */}
      <MemeWallSection />

      {/* Brand Safety + FAQ */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-[28px] bg-white border border-[#E3E3E3] p-8 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F8D1E0] px-3.5 py-1 text-xs font-semibold text-[#050505]">
              <ShieldCheck className="h-4 w-4 text-[#E91E63]" />
              <span>Brand Safety First</span>
            </span>
            <h2 className="text-card-display text-[#050505]">
              Funny is good. Brand-safe is better.
            </h2>
            <div className="space-y-3 pt-2">
              {SAFEGUARDS.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#050505]">
                  <CheckCircle2 className="h-4 w-4 text-[#E91E63] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-card-display text-[#050505]">Frequently Asked Questions</h2>
            <FaqAccordion />
          </div>
        </div>
      </section>

      <ServiceCrossLinks
        currentSlug="pr-meme-marketing"
        featuredCaseStudySlugs={["instaconfluence", "coke-studio-bharat"]}
      />
      <HomeCtaSection />
    </>
  );
}
