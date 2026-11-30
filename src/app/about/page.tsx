import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Target, Compass, ShieldCheck, Mail, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { COMPANY_INFO } from "@/data/companyData";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildCanonicalUrl, buildPageMetadata } from "@/lib/seo-config";
import { ORGANIZATION_ID, buildBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "About Clout Adda | Culture-Driven Creative Agency",
  description:
    "Get to know Clout Adda, our five-discipline philosophy and how we connect brands, creators, content, PR and live experiences across culture.",
  path: "/about",
});

const DISCIPLINES = [
  {
    name: "Strategy",
    desc: "Audience truth and cultural positioning before execution.",
    color: "bg-[#F8D1E0] text-[#050505]",
  },
  {
    name: "Content",
    desc: "Platform-native reels, carousels, and visual stories.",
    color: "bg-[#BDF8EB] text-[#050505]",
  },
  {
    name: "Creators",
    desc: "Genuine partnerships with vetted, relevant voices.",
    color: "bg-[#FFF2BF] text-[#050505]",
  },
  {
    name: "Culture",
    desc: "Real-time internet wit, memes, and earned PR.",
    color: "bg-[#050505] text-white",
  },
  {
    name: "Experiences",
    desc: "Campus conclaves, live stages, and brand activations.",
    color: "bg-[#F8D1E0] text-[#050505]",
  },
];

const PRINCIPLES = [
  {
    icon: Target,
    num: "01",
    title: "Strategy Precedes Content",
    description:
      "Every meme, creator collaboration, and live event is anchored in a clear brand objective and audience insight.",
    bg: "bg-[#FFF2BF]",
  },
  {
    icon: Compass,
    num: "02",
    title: "Cultural Fluency",
    description:
      "Internet culture shifts daily. Our team creates natively for the feeds, group chats, and communities your audience lives in.",
    bg: "bg-[#F8D1E0]",
  },
  {
    icon: ShieldCheck,
    num: "03",
    title: "Brand Safety First",
    description:
      "Humour only works when it protects brand trust. Every deliverable goes through tone, context, and approval checks.",
    bg: "bg-[#BDF8EB]",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Clout Adda",
    url: buildCanonicalUrl("/about"),
    mainEntity: { "@id": ORGANIZATION_ID },
  };

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), aboutSchema]} />
      <PageHeader
        badge="About Clout Adda"
        title="We Get the Culture. We Get the Brief. We Get to"
        accentWord="Work."
        description="Clout Adda brings together brands, creativity, creators and culture—helping modern companies earn genuine attention across feeds and real-world stages."
        backHref="/"
        backLabel="Back to Home"
        breadcrumbs={breadcrumbs}
        highlights={[
          "500M+ Organic Views Delivered",
          "50+ Companies & Institutions Served",
          "500+ Verified Creators Across 10+ Verticals",
        ]}
        stickerNote="Culture first ✦"
      />

      {/* Brand Manifesto & Agency Intro */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal variant="fade-up" className="lg:col-span-7">
            <div className="h-full rounded-[28px] bg-white border border-[#E3E3E3] p-8 sm:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <span className="inline-flex items-center rounded-full bg-[#050505] px-3.5 py-1 text-xs font-semibold text-white">
                  Our Manifesto
                </span>
                <h2 className="text-secondary-display text-[#050505]">
                  People scroll past ads. They remember what makes them feel something.
                </h2>
                <p className="text-body-copy text-[#666666]">{COMPANY_INFO.manifesto.copy}</p>
              </div>

              <div className="pt-6 border-t border-[#E3E3E3] flex flex-wrap gap-8">
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#050505]">
                    500M+
                  </div>
                  <div className="text-xs font-semibold text-[#666666] mt-0.5">
                    Total Views Delivered
                  </div>
                </div>
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#050505]">
                    50+
                  </div>
                  <div className="text-xs font-semibold text-[#666666] mt-0.5">
                    Companies Served
                  </div>
                </div>
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#050505]">
                    500+
                  </div>
                  <div className="text-xs font-semibold text-[#666666] mt-0.5">
                    Verified Creators
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="clip-up" className="lg:col-span-5">
            <div className="h-full rounded-[28px] overflow-hidden bg-[#050505] text-white relative min-h-[340px] flex flex-col justify-end p-8">
              <Image
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"
                alt="Live conference hall stage lighting representing Clout Adda cultural and brand experiences"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover opacity-55"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 space-y-2">
                <span className="inline-block rounded-full bg-[#E91E63] px-3 py-1 text-xs font-semibold text-white">
                  Our Formula
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold leading-snug">
                  Brands. Creators. Content. Culture. Conversations. Experiences.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Five-Discipline Framework */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-secondary-display text-[#050505]">Five-Discipline Framework</h2>
              <p className="mt-2 text-support-copy text-[#666666]">
                Every campaign connects strategy with execution across five core pillars.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E91E63] hover:underline"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DISCIPLINES.map((disc, idx) => (
              <StaggerItem key={disc.name}>
                <div className="studio-card h-full rounded-[24px] bg-white border border-[#E3E3E3] p-6 flex flex-col justify-between min-h-[180px]">
                  <span
                    className={`inline-flex h-8 w-10 items-center justify-center rounded-xl text-xs font-extrabold ${disc.color}`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="mt-6">
                    <h3 className="font-display text-xl font-bold text-[#050505]">{disc.name}</h3>
                    <p className="mt-1.5 text-sm text-[#666666] leading-relaxed">{disc.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Agency Principles */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <h2 className="text-secondary-display text-[#050505] mb-8">How We Think.</h2>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.num}>
                  <div
                    className={`studio-card h-full rounded-[28px] p-8 flex flex-col justify-between ${item.bg}`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#050505]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold text-[#050505]/70">{item.num}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#050505]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#050505]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Arched Leadership Cards */}
      <section className="py-10 sm:py-16 bg-[#F4F4F4]">
        <div className="page-shell">
          <div className="max-w-2xl mx-auto text-center mb-10 space-y-2">
            <span className="inline-flex items-center rounded-full bg-[#050505] px-4 py-1.5 text-xs font-semibold text-white">
              Leadership
            </span>
            <h2 className="text-section-display text-[#050505]">
              Meet the People Behind the Work.
            </h2>
            <p className="text-body-copy text-[#666666]">
              The leadership team guiding brand strategy, creators, and live experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {COMPANY_INFO.contacts.map((person, idx) => {
              const isFirst = idx === 0;
              return (
                <div
                  key={person.name}
                  className="group studio-card rounded-[28px] bg-white border border-[#E3E3E3] p-6 sm:p-8 flex flex-col items-center text-center space-y-5"
                >
                  <div
                    className={`relative w-full max-w-[260px] aspect-[4/4.3] rounded-t-full rounded-b-[24px] border-4 border-white shadow-[0_12px_30px_rgba(0,0,0,0.08)] flex flex-col items-center justify-center overflow-hidden ${
                      isFirst ? "bg-[#F8D1E0]" : "bg-[#BDF8EB]"
                    }`}
                  >
                    <span className="font-handwritten text-xl text-[#050505]/70 mb-2">
                      {isFirst ? "Operations & Growth ✦" : "Campaign Strategy ✦"}
                    </span>
                    <div className="h-24 w-24 rounded-full bg-white border-2 border-[#050505] flex items-center justify-center font-display text-3xl font-extrabold text-[#050505] shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {getInitials(person.name)}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#050505]">
                      {person.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#E91E63]">{person.role}</p>
                  </div>

                  <div className="w-full pt-4 border-t border-[#E3E3E3] flex flex-col items-center gap-2 text-sm font-medium">
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-flex items-center gap-2 text-[#050505] hover:text-[#E91E63] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#E91E63]" />
                      <span>{person.email}</span>
                    </a>
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 text-[#666666] hover:text-[#050505] transition-colors"
                    >
                      <Phone className="h-4 w-4 text-[#666666]" />
                      <span>{person.phone}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
