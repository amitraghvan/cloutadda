import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { MemeWallSection } from "@/components/home/MemeWallSection";
import { MemeLabInteractive } from "@/components/services/MemeLabInteractive";
import { FaqAccordion } from "@/components/services/FaqAccordion";
import { MEME_MARKETING_CHECKS, MEME_MARKETING_BENEFITS } from "@/data/servicesData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

export const metadata: Metadata = {
  title: "PR & Meme Marketing | Culture, Wit & Earned Media",
  description:
    "From relatable memes and trending formats to brand storytelling and earned media, we help your brand join conversations people already care about.",
  alternates: {
    canonical: "https://cloutadda.com/services/pr-meme-marketing",
  },
  openGraph: {
    title: "PR & Meme Marketing — CLOUT ADDA®",
    description:
      "Your brand should be part of the conversation. Discover how strategic meme marketing and PR storytelling earn attention.",
    url: "https://cloutadda.com/services/pr-meme-marketing",
    type: "website",
  },
};

const SAFEGUARDS = [
  "Audience sensitivity and regional cultural nuances",
  "Brand reputation and category regulatory checks",
  "Copyright and asset usage verification",
  "100% formal brand approval prior to publishing",
];

export default function PrMemeMarketingPage() {
  return (
    <>
      <PageHeader
        badge="PR & Meme Marketing"
        number="02"
        title="Your Brand Should Be Part of the"
        accentWord="Conversation."
        description="People scroll past traditional ads every day. A relatable idea, timely meme, or earned story worth sharing makes them stop."
        backHref="/services"
        backLabel="All Services"
        accentColor="cyan"
      />

      {/* Clarity Comparison */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-secondary-display text-[#050505]">
              So, What Is Strategic Meme Marketing?
            </h2>
            <p className="text-body-copy text-[#666666]">
              It uses humour, relatable everyday situations, and internet-native formats to
              communicate a brand&apos;s message naturally—paired with earned media narratives that
              build lasting credibility.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#050505] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors"
            >
              <span>Start a Campaign</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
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

      {/* Benefits & 5-Point Restraint Check */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell space-y-12">
          <div>
            <h2 className="text-secondary-display text-[#050505] mb-8">Why It Works.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MEME_MARKETING_BENEFITS.map((benefit) => (
                <div
                  key={benefit.number}
                  className="studio-card rounded-[24px] bg-white border border-[#E3E3E3] p-7"
                >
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
              ))}
            </div>
          </div>

          <div className="rounded-[32px] bg-[#050505] text-white p-8 sm:p-12">
            <div className="max-w-2xl mb-8">
              <span className="inline-block rounded-full bg-[#FFDB38] px-3.5 py-1 text-xs font-bold text-[#050505]">
                Our 5-Point Filter
              </span>
              <h2 className="mt-3 text-secondary-display text-white">
                Trending Doesn&apos;t Always Mean Relevant.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MEME_MARKETING_CHECKS.map((check) => (
                <div
                  key={check.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 space-y-2"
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
        </div>
      </section>

      {/* Restored Interactive Meme Wall */}
      <MemeWallSection />

      {/* Interactive Meme Lab */}
      <section id="meme-lab" className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <MemeLabInteractive />
        </div>
      </section>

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

      <HomeCtaSection />
    </>
  );
}
