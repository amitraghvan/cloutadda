import { MEME_MARKETING_FAQS } from "@/data/servicesData";
import { FaqAccordion } from "@/components/services/FaqAccordion";

export function HomeFaqSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F4F4F4]" aria-label="Frequently Asked Questions">
      <div className="page-shell max-w-3xl">
        <div className="text-center mb-10 sm:mb-12 space-y-3">
          <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
            FAQ
          </span>
          <h2 className="text-section-display text-[#050505]">
            Got Questions? We&apos;ve Got Answers.
          </h2>
          <p className="text-body-copy text-[#666666]">
            Everything you need to know before starting a conversation.
          </p>
        </div>

        <FaqAccordion items={MEME_MARKETING_FAQS.slice(0, 5)} />
      </div>
    </section>
  );
}
