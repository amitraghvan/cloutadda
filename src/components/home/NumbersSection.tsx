import { Eye, Building2, BadgeCheck } from "lucide-react";
import { AnimatedCounter } from "@/components/animation/AnimatedCounter";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

const TRUST_CARDS = [
  {
    value: 500,
    suffix: "M+",
    label: "Total Views Delivered",
    description: "Organic attention earned across video, meme, and creator campaigns.",
    icon: Eye,
    badgeBg: "bg-[#F8D1E0] text-[#050505]",
    iconColor: "text-[#E91E63]",
  },
  {
    value: 50,
    suffix: "+",
    label: "Companies Served",
    description: "Direct engagements across startups, enterprises, and campus ecosystems.",
    icon: Building2,
    badgeBg: "bg-[#BDF8EB] text-[#050505]",
    iconColor: "text-[#050505]",
  },
  {
    value: 500,
    suffix: "+",
    label: "Verified Creators",
    description: "Curated creators across 10+ verticals, backed by a 5,000+ outreach network.",
    icon: BadgeCheck,
    badgeBg: "bg-[#FFF2BF] text-[#050505]",
    iconColor: "text-[#050505]",
  },
];

export function NumbersSection() {
  return (
    <section className="py-10 sm:py-14 bg-[#F4F4F4]" aria-label="Trust Signals">
      <div className="page-shell">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUST_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.label}>
                <div className="studio-card h-full rounded-[26px] bg-white border border-[#E3E3E3] p-7 sm:p-8 flex flex-col justify-between min-h-[210px]">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${card.badgeBg}`}
                    >
                      <Icon className={`h-5 w-5 ${card.iconColor}`} />
                    </span>
                    <span className="text-xs font-medium text-[#888888]">Verified Metric</span>
                  </div>

                  <div className="mt-6">
                    <div className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[#050505]">
                      <AnimatedCounter value={card.value} suffix={card.suffix} />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#050505]">
                      {card.label}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#666666] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <p className="mt-4 text-xs text-[#888888] text-center sm:text-left">
          *500+ verified creators refers specifically to our vetted exclusive roster across 10+
          categories; our broader pan-India outreach network spans 5,000+ creators.
        </p>
      </div>
    </section>
  );
}
