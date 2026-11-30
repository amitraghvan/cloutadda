"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

const HOME_SERVICES = [
  {
    id: "social-media-marketing",
    label: "01 · Social Feeds",
    title: "Social Media Marketing",
    description:
      "Strategy, content creation, and consistent storytelling across Instagram, YouTube, and LinkedIn.",
    href: "/services/social-media-marketing",
    cardClass: "bg-[#F8D1E0] text-[#050505] border-transparent",
    mutedClass: "text-[#050505]/75",
    pillClass: "bg-white/85 text-[#050505]",
    ctaClass: "bg-[#050505] text-white group-hover:bg-[#E91E63]",
    doodle: (
      <svg
        viewBox="0 0 88 88"
        className="h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
        fill="none"
        aria-hidden="true"
      >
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
        <path d="M22 54H48" stroke="#050505" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 62H38" stroke="#050505" strokeWidth="2.5" strokeLinecap="round" />
        <circle
          cx="66"
          cy="24"
          r="12"
          fill="#E91E63"
          stroke="#050505"
          strokeWidth="2.5"
          className="transition-transform duration-300 origin-[66px_24px] group-hover:rotate-90"
        />
        <path d="M66 19V29M61 24H71" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "pr-meme-marketing",
    label: "02 · Internet Culture",
    title: "PR & Meme Marketing",
    description:
      "Relatable internet humour, timely cultural moments, and earned media stories people share.",
    href: "/services/pr-meme-marketing",
    cardClass: "bg-[#FFF2BF] text-[#050505] border-transparent",
    mutedClass: "text-[#050505]/75",
    pillClass: "bg-white/85 text-[#050505]",
    ctaClass: "bg-[#050505] text-white group-hover:bg-[#E91E63]",
    doodle: (
      <svg
        viewBox="0 0 88 88"
        className="h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
        fill="none"
        aria-hidden="true"
      >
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
    ),
  },
  {
    id: "influencer-marketing",
    label: "03 · Creator Network",
    title: "Influencer Marketing",
    description:
      "Creator campaigns built around genuine audience fit, backed by 500+ verified category voices.",
    href: "/services/influencer-marketing",
    cardClass: "bg-[#BDF8EB] text-[#050505] border-transparent",
    mutedClass: "text-[#050505]/75",
    pillClass: "bg-white/85 text-[#050505]",
    ctaClass: "bg-[#050505] text-white group-hover:bg-[#E91E63]",
    doodle: (
      <svg
        viewBox="0 0 88 88"
        className="h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1"
        fill="none"
        aria-hidden="true"
      >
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
    ),
  },
  {
    id: "social-events-marketing",
    label: "04 · Live Gatherings",
    title: "Social Events Marketing",
    description:
      "Campus conclaves, creator summits, and live concerts that turn audiences into communities.",
    href: "/services/social-events-marketing",
    cardClass: "bg-white text-[#050505] border-[#E3E3E3]",
    mutedClass: "text-[#666666]",
    pillClass: "bg-[#F4F4F4] text-[#050505]",
    ctaClass: "bg-[#050505] text-white group-hover:bg-[#E91E63]",
    doodle: (
      <svg
        viewBox="0 0 88 88"
        className="h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="10"
          y="22"
          width="68"
          height="44"
          rx="12"
          fill="#F8D1E0"
          stroke="#050505"
          strokeWidth="2.5"
        />
        <path d="M32 22V66" stroke="#050505" strokeWidth="2.5" strokeDasharray="4 4" />
        <circle cx="56" cy="44" r="10" fill="#FFDB38" stroke="#050505" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "podcasting",
    label: "05 · Long-Form",
    title: "Podcasting",
    description:
      "Branded video podcasts from concept and production to guest coordination and clips distribution.",
    href: "/services/podcasting",
    cardClass: "bg-[#050505] text-white border-transparent",
    mutedClass: "text-white/75",
    pillClass: "bg-white/15 text-white",
    ctaClass: "bg-white text-[#050505] group-hover:bg-[#FFDB38]",
    doodle: (
      <svg
        viewBox="0 0 88 88"
        className="h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="34"
          y="14"
          width="20"
          height="34"
          rx="10"
          fill="#E91E63"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <path
          d="M24 40C24 51.046 32.954 60 44 60C55.046 60 64 51.046 64 40"
          stroke="#25E6C1"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M44 60V74M32 74H56" stroke="#FFDB38" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "brand-activations",
    label: "06 · Experiences",
    title: "Brand Activations & Experiences",
    description:
      "Interactive pop-ups, stadium-grade shows, and tactile brand moments people talk about.",
    href: "/services/social-events-marketing#activations",
    cardClass: "bg-[#F8D1E0] text-[#050505] border-transparent",
    mutedClass: "text-[#050505]/75",
    pillClass: "bg-white/85 text-[#050505]",
    ctaClass: "bg-[#050505] text-white group-hover:bg-[#E91E63]",
    doodle: (
      <svg
        viewBox="0 0 88 88"
        className="h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M44 12L51.5 32.5L72 40L51.5 47.5L44 68L36.5 47.5L16 40L36.5 32.5L44 12Z"
          fill="#FFDB38"
          stroke="#050505"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="68" cy="66" r="8" fill="#25E6C1" stroke="#050505" strokeWidth="2" />
      </svg>
    ),
  },
];

export function ServicesOverviewSection() {
  return (
    <section id="services-overview" className="py-14 sm:py-20 bg-[#F4F4F4]">
      <div className="page-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
              Services
            </span>
            <h2 className="mt-3 text-section-display text-[#050505]">What We Do Best.</h2>
          </div>

          <div className="max-w-md space-y-2.5">
            <p className="text-body-copy text-[#666666]">
              Creative thinking. Cultural relevance. Real-world impact.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E91E63] hover:underline"
            >
              <span>Explore all services</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HOME_SERVICES.map((service) => (
            <StaggerItem key={service.id}>
              <Link
                href={service.href}
                className={`group studio-card h-full rounded-[28px] sm:rounded-[32px] border p-7 sm:p-9 flex flex-col justify-between min-h-[270px] ${service.cardClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold ${service.pillClass}`}
                  >
                    {service.label}
                  </span>
                  {service.doodle}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div className="space-y-2 max-w-md">
                    <h3 className="text-card-display">{service.title}</h3>
                    <p className={`text-sm leading-relaxed ${service.mutedClass}`}>
                      {service.description}
                    </p>
                  </div>

                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${service.ctaClass}`}
                    aria-label={`Explore ${service.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
