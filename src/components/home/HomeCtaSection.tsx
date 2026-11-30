import Link from "next/link";
import { Mail, CheckCircle2, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { ActionButton } from "@/components/ui/ActionButton";
import { Reveal } from "@/components/motion/MotionPrimitives";

const QUICK_TOPICS = [
  "Social Media Marketing",
  "PR & Meme Marketing",
  "Influencer Marketing",
  "Social Events Marketing",
  "Branded Podcasting",
];

const ENGAGEMENT_STEPS = [
  { num: "01", text: "Share your campaign brief or brand challenge" },
  { num: "02", text: "Direct alignment call with Yash Patel & Rudransh Mishra" },
  { num: "03", text: "Custom creative direction & execution scope" },
];

export function HomeCtaSection() {
  return (
    <section className="py-12 sm:py-16 bg-[#F4F4F4]">
      <div className="page-shell">
        <Reveal variant="fade-up">
          <div className="rounded-[32px] sm:rounded-[36px] bg-[#F8D1E0] p-4 sm:p-6 lg:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Colored Panel */}
              <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
                    Custom Engagement
                  </span>
                  <h2 className="text-section-display text-[#050505]">
                    Let&apos;s Build Something People Remember.
                  </h2>
                  <p className="text-body-copy text-[#050505]/80">
                    Bring us your next big idea. We&apos;ll help turn it into something worth
                    talking about.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {ENGAGEMENT_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="flex items-center gap-3 rounded-2xl bg-white/65 px-4 py-3 text-sm font-semibold text-[#050505]"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#050505] text-xs font-bold text-white">
                        {step.num}
                      </span>
                      <span>{step.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Structured White Inset Panel */}
              <div className="lg:col-span-6 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E3E3E3] p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-handwritten text-2xl text-[#E91E63]">
                      Start with a topic ↗
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#BDF8EB] px-3 py-1 text-xs font-bold text-[#050505]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Custom Scoped</span>
                    </span>
                  </div>

                  <h3 className="text-card-display text-[#050505]">
                    What Are You Looking to Launch?
                  </h3>

                  <p className="text-sm text-[#666666] leading-relaxed">
                    Every brand brief is scoped around your goals, audience, and timeline. Pick a
                    focus area to jump straight into our inquiry form:
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {QUICK_TOPICS.map((topic) => (
                      <Link
                        key={topic}
                        href={`/contact?service=${encodeURIComponent(topic)}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E3E3] bg-[#F4F4F4] px-3.5 py-2 text-xs font-semibold text-[#050505] hover:border-[#050505] hover:bg-[#FFF2BF] transition-colors"
                      >
                        <span>{topic}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#E91E63]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#E3E3E3]">
                  <ActionButton
                    href="/contact"
                    variant="primary"
                    size="lg"
                    className="w-full justify-between"
                  >
                    START A CONVERSATION
                  </ActionButton>

                  <a
                    href={`mailto:${COMPANY_INFO.generalEmail}`}
                    className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#666666] hover:text-[#E91E63] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#E91E63]" />
                    <span>Direct desk: {COMPANY_INFO.generalEmail}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
