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
import { JsonLd } from "@/components/seo/JsonLd";
import { MEME_MARKETING_FAQS } from "@/data/servicesData";
import { SEO_DEFAULTS, buildPageMetadata } from "@/lib/seo-config";
import { buildFaqSchema } from "@/lib/structured-data";

const homeMetadataBase = buildPageMetadata({
  title: SEO_DEFAULTS.defaultTitle,
  description:
    "Discover Clout Adda, a creative agency connecting brands with culture through strategic social media, PR, meme marketing, creator partnerships and live experiences.",
  path: "/",
  ogTitle: SEO_DEFAULTS.defaultTitle,
});

export const metadata: Metadata = {
  ...homeMetadataBase,
  title: {
    absolute: SEO_DEFAULTS.defaultTitle,
  },
};

export default function HomePage() {
  const faqSchema = buildFaqSchema(MEME_MARKETING_FAQS.slice(0, 5));

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* 01: Hero */}
      <HeroSection />

      {/* 02: Trust Signals */}
      <NumbersSection />

      {/* 03: Interactive Who We Are & Five Pillars */}
      <WhoWeAreSection />

      {/* 04: Pastel Services Bento Grid */}
      <ServicesOverviewSection />

      {/* 05: Connected Black Process Section */}
      <HowWeWorkSection />

      {/* 06: Why Clout Adda (2x2 Pastel Grid) */}
      <WhyCloutAddaSection />

      {/* 07: Selected Work with Working Filters */}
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
