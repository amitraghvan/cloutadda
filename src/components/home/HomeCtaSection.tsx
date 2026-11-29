import { Mail, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { ActionButton } from "@/components/ui/ActionButton";

export function HomeCtaSection() {
  return (
    <section className="py-12 sm:py-16 bg-[#F4F4F4]">
      <div className="page-shell">
        {/* Two-Part Motion7-Inspired Conversion Composition */}
        <div className="rounded-[32px] sm:rounded-[40px] bg-[#F8D1E0] p-4 sm:p-6 lg:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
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
                  Bring us your next big idea. We&apos;ll help turn it into something worth talking
                  about.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {[
                  "Tailored strategy across social, creators, PR, and live events",
                  "500+ vetted creators & 50+ companies served",
                  "Direct access to Clout Adda leadership",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#050505]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#E91E63] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right White Inset Panel */}
            <div className="lg:col-span-6 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E3E3E3] p-7 sm:p-10 flex flex-col justify-between gap-8 shadow-sm">
              <div className="space-y-3">
                <span className="font-handwritten text-2xl text-[#E91E63] block">
                  Ready when you are ↗
                </span>
                <h3 className="text-card-display text-[#050505]">
                  Scope Your Campaign With Us
                </h3>
                <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
                  Every brand engagement is scoped around your goals, audience, and timeline—no
                  cookie-cutter packages.
                </p>
              </div>

              <div className="space-y-4">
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
                  <span>Or email {COMPANY_INFO.generalEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
