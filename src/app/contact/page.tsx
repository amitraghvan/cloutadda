import type { Metadata } from "next";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildCanonicalUrl, buildPageMetadata } from "@/lib/seo-config";
import { ORGANIZATION_ID, buildBreadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Clout Adda | Discuss Your Brand Campaign",
  description:
    "Start a conversation with Clout Adda leadership about social media marketing, PR & meme marketing, influencer campaigns, podcasts and live brand experiences.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Clout Adda",
    url: buildCanonicalUrl("/contact"),
    mainEntity: { "@id": ORGANIZATION_ID },
  };

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), contactSchema]} />
      <ContactFormClient />
    </>
  );
}
