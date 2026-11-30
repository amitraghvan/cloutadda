import type { Metadata } from "next";
import { BizfluenceView } from "@/components/work/BizfluenceView";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildCaseStudySchema } from "@/lib/structured-data";

const study = PORTFOLIO_LIST.find((p) => p.slug === "bizfluence-2")!;
const CASE_PATH = "/work/bizfluence-2";
const CASE_DESCRIPTION =
  "Documented execution of our Business & Entrepreneurship Forum featuring founders and media leaders including Shantanu Deshpande, L. V. Navaneeth, Vivek Law and Sohrab Sitaram.";

export const metadata: Metadata = buildPageMetadata({
  title: study.title,
  description: CASE_DESCRIPTION,
  path: CASE_PATH,
  ogImage: study.heroImage,
  ogType: "article",
});

export default function BizfluencePage() {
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
      <BizfluenceView />
    </>
  );
}
