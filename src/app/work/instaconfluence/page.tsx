import type { Metadata } from "next";
import { InstaConfluenceView } from "@/components/work/InstaConfluenceView";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildCaseStudySchema } from "@/lib/structured-data";

const study = PORTFOLIO_LIST.find((p) => p.slug === "instaconfluence")!;
const CASE_PATH = "/work/instaconfluence";
const CASE_DESCRIPTION =
  "Documented execution of InstaConfluence on 30 April 2024 with Lovely Professional University bringing creators, storytellers and student audiences together.";

export const metadata: Metadata = buildPageMetadata({
  title: "InstaConfluence Case Study",
  description: CASE_DESCRIPTION,
  path: CASE_PATH,
  ogImage: study.heroImage,
  ogType: "article",
});

export default function InstaConfluencePage() {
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
    date: "2024-04-30",
    partner: study.partner,
    category: study.category,
  });

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), schema]} />
      <InstaConfluenceView />
    </>
  );
}
