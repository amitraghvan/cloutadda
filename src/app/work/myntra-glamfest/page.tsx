import type { Metadata } from "next";
import { MyntraGlamfestView } from "@/components/work/MyntraGlamfestView";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildCaseStudySchema } from "@/lib/structured-data";

const study = PORTFOLIO_LIST.find((p) => p.slug === "myntra-glamfest")!;
const CASE_PATH = "/work/myntra-glamfest";
const CASE_DESCRIPTION =
  "Documented execution of Myntra Glamfest × LPU featuring headline live artist Farhan Akhtar staged at Baldev Raj Mittal Unipolis.";

export const metadata: Metadata = buildPageMetadata({
  title: "Myntra Glamfest × LPU Case Study",
  description: CASE_DESCRIPTION,
  path: CASE_PATH,
  ogImage: study.heroImage,
  ogType: "article",
});

export default function MyntraGlamfestPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: study.title, path: CASE_PATH },
  ];

  const schema = buildCaseStudySchema({
    title: study.title,
    description: CASE_DESCRIPTION,
    path: CASE_PATH,
    image: study.heroImage,
    date: "2026-04-13",
    venue: study.venue,
    partner: study.partner,
    category: study.category,
  });

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), schema]} />
      <MyntraGlamfestView />
    </>
  );
}
