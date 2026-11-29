import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { NumbersSection } from "@/components/home/NumbersSection";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { ServicesOverviewSection } from "@/components/home/ServicesOverviewSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { WhyCloutAddaSection } from "@/components/home/WhyCloutAddaSection";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { CreatorShowcaseSection } from "@/components/home/CreatorShowcaseSection";
import { CloutCheckSection } from "@/components/home/CloutCheckSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";

export const metadata: Metadata = {
  title: "CLOUT ADDA® — Creative & Culture Agency",
  description:
    "We connect brands with culture, creators and conversations through strategic campaigns and unforgettable experiences.",
  alternates: {
    canonical: "https://cloutadda.com",
  },
  openGraph: {
    title: "CLOUT ADDA® — Make Your Brand Impossible to Ignore.",
    description:
      "We connect brands with culture, creators and conversations through strategic campaigns and unforgettable experiences.",
    url: "https://cloutadda.com",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      {/* 01: Hero */}
      <HeroSection />

      {/* 02: Trust & Performance */}
      <NumbersSection />

      {/* 03: Who We Are */}
      <WhoWeAreSection />

      {/* 04: Pastel Services Grid */}
      <ServicesOverviewSection />

      {/* 05: Black Process Section */}
      <HowWeWorkSection />

      {/* 06: Why Clout Adda (2x2 Pastel Grid) */}
      <WhyCloutAddaSection />

      {/* 07: Selected Work / Case Studies */}
      <SelectedWorkSection />

      {/* 08: Creator Network */}
      <CreatorShowcaseSection />

      {/* 09: Interactive Brand Diagnostic */}
      <CloutCheckSection />

      {/* 10: FAQ */}
      <HomeFaqSection />

      {/* 11: Custom Engagement & Final CTA */}
      <HomeCtaSection />
    </>
  );
}
