"use client";

import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

const REASONS = [
  {
    label: "Cultural Understanding",
    title: "Culture First",
    description:
      "We speak the real language of internet feeds, campus communities, and modern subcultures—never forced corporate jargon.",
    bg: "bg-[#FFF2BF] border-transparent",
    doodle: (
      <svg
        viewBox="0 0 80 80"
        className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M44 10L20 44H40L36 70L60 36H40L44 10Z"
          fill="#FFDB38"
          stroke="#050505"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Creator Network",
    title: "The Right Voices",
    description:
      "With 500+ vetted creators across 10+ categories and a 5,000+ outreach pool, we prioritize genuine audience fit over vanity reach.",
    bg: "bg-[#F8D1E0] border-transparent",
    doodle: (
      <svg
        viewBox="0 0 80 80"
        className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="24" cy="28" r="10" fill="#FFFFFF" stroke="#050505" strokeWidth="2.5" />
        <circle cx="56" cy="28" r="10" fill="#E91E63" stroke="#050505" strokeWidth="2.5" />
        <circle cx="40" cy="54" r="10" fill="#FFDB38" stroke="#050505" strokeWidth="2.5" />
        <path d="M32 34L36 45M48 34L44 45M34 28H46" stroke="#050505" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    label: "Strategic Storytelling",
    title: "Stories That Connect",
    description:
      "From short-form Reels and podcasts to relatable memes, every asset starts with brand objectives and clear communication.",
    bg: "bg-[#BDF8EB] border-transparent",
    doodle: (
      <svg
        viewBox="0 0 80 80"
        className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 22C14 16.477 18.477 12 24 12H56C61.523 12 66 16.477 66 22V46C66 51.523 61.523 56 56 56H34L20 68V56H24C18.477 56 14 51.523 14 46V22Z"
          fill="#FFFFFF"
          stroke="#050505"
          strokeWidth="2.5"
        />
        <path d="M26 28H54M26 38H44" stroke="#050505" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Integrated Experiences",
    title: "Experiences That Stay",
    description:
      "We bridge online buzz and real-world moments—delivering campus conclaves, stadium concerts, and brand activations end to end.",
    bg: "bg-white border-[#E3E3E3]",
    doodle: (
      <svg
        viewBox="0 0 80 80"
        className="h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="40" cy="40" r="24" fill="#F4F4F4" stroke="#050505" strokeWidth="2.5" />
        <path
          d="M40 20L44.5 34.5L59 39L44.5 43.5L40 58L35.5 43.5L21 39L35.5 34.5L40 20Z"
          fill="#E91E63"
          stroke="#050505"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function WhyCloutAddaSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#F4F4F4]">
      <div className="page-shell">
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-3">
          <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
            Why Clout Adda
          </span>
          <h2 className="text-section-display text-[#050505]">Why Brands Choose Clout Adda.</h2>
          <p className="text-body-copy text-[#666666]">
            Because meaningful attention takes more than ordinary marketing.
          </p>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REASONS.map((reason) => (
            <StaggerItem key={reason.title}>
              <div
                className={`group studio-card h-full rounded-[28px] sm:rounded-[32px] border p-7 sm:p-9 flex flex-col justify-between min-h-[230px] ${reason.bg}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex rounded-full bg-white/85 border border-[#050505]/10 px-3.5 py-1 text-xs font-bold text-[#050505]">
                    {reason.label}
                  </span>
                  {reason.doodle}
                </div>

                <div className="mt-6 space-y-2">
                  <h3 className="text-card-display text-[#050505]">{reason.title}</h3>
                  <p className="text-sm sm:text-base text-[#050505]/75 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
