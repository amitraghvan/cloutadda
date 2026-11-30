import type { Metadata } from "next";
import { CokeStudioBharatView } from "@/components/work/CokeStudioBharatView";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { buildPageMetadata } from "@/lib/seo-config";
import { buildBreadcrumbSchema, buildCaseStudySchema } from "@/lib/structured-data";

const study = PORTFOLIO_LIST.find((p) => p.slug === "coke-studio-bharat")!;
const CASE_PATH = "/work/coke-studio-bharat";
const CASE_DESCRIPTION =
  "Documented execution of our Indian Music & Cultural Showcase in collaboration with Coke Studio Bharat uniting 30,000+ students with live performances by Sunidhi Chauhan and Rashmeet Kaur.";

export const metadata: Metadata = buildPageMetadata({
  title: study.title,
  description: CASE_DESCRIPTION,
  path: CASE_PATH,
  ogImage: study.heroImage,
  ogType: "article",
});

export default function CokeStudioBharatPage() {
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
    date: "2023-11",
    partner: study.partner,
    category: study.category,
  });

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), schema]} />
      <CokeStudioBharatView />
    </>
  );
}
