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

      {/* 02: Trust Signals */}
      <NumbersSection />

      {/* 03: Interactive Who We Are & Five Pillars */}
      <WhoWeAreSection />

      {/* 05: Pastel Services Bento Grid */}
      <ServicesOverviewSection />

      {/* 06: Connected Black Process Section */}
      <HowWeWorkSection />

      {/* 07: Why Clout Adda (2x2 Pastel Grid) */}
      <WhyCloutAddaSection />

      {/* 08: Selected Work with Working Filters */}
      <SelectedWorkSection />

      {/* 09: Creator Network */}
      <CreatorShowcaseSection />

      {/* 10: Interactive Brand Diagnostic */}
      <CloutCheckSection />

      {/* 11: FAQ */}
      <HomeFaqSection />

      {/* 12: Custom Engagement & Final CTA */}
      <HomeCtaSection />
    </>
  );
}
