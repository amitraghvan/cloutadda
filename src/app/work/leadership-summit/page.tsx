import type { Metadata } from "next";
import { LeadershipSummitView } from "@/components/work/LeadershipSummitView";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildCaseStudySchema } from "@/lib/structured-data";

const study = PORTFOLIO_LIST.find((p) => p.slug === "leadership-summit")!;
const CASE_PATH = "/work/leadership-summit";
const CASE_DESCRIPTION =
  "Documented execution of Leadership Summit convening national thought-leaders Jaya Kishori, Khan Sir, Smriti Irani, Anurag Thakur and Suresh Prabhu.";

export const metadata: Metadata = buildPageMetadata({
  title: "Leadership Summit Case Study",
  description: CASE_DESCRIPTION,
  path: CASE_PATH,
  ogImage: study.heroImage,
  ogType: "article",
});

export default function LeadershipSummitPage() {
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
    category: study.category,
  });

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), schema]} />
      <LeadershipSummitView />
    </>
  );
}
