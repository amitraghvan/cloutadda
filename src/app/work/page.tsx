import type { Metadata } from "next";
import { WorkArchiveClient } from "@/components/work/WorkArchiveClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { buildCanonicalUrl, buildPageMetadata } from "@/lib/seo-config";
import { ORGANIZATION_ID, buildBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Selected Work & Case Studies",
  description:
    "Explore Clout Adda's documented execution across national conclaves, creator summits and live music brand experiences including Coke Studio Bharat × LPU, Myntra Glamfest and InstaConfluence.",
  path: "/work",
});

export default function WorkPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ];

  const workSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Clout Adda Case Studies & Documented Work",
    url: buildCanonicalUrl("/work"),
    publisher: { "@id": ORGANIZATION_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PORTFOLIO_LIST.map((proj, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: proj.title,
        url: buildCanonicalUrl(`/work/${proj.slug}`),
      })),
    },
  };

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), workSchema]} />
      <WorkArchiveClient />
    </>
  );
}
