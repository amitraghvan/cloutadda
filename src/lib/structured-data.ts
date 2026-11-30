import { COMPANY_INFO } from "@/data/companyData";
import { SEO_DEFAULTS, SITE_URL, buildAbsoluteUrl, buildCanonicalUrl } from "@/lib/seo-config";
import type { FaqItem } from "@/components/services/FaqAccordion";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildRootSiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: COMPANY_INFO.name,
        legalName: COMPANY_INFO.name,
        alternateName: "Clout Adda",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: buildAbsoluteUrl(SEO_DEFAULTS.logoPath),
        },
        image: buildAbsoluteUrl(SEO_DEFAULTS.defaultOgImage),
        slogan: COMPANY_INFO.tagline,
        description: SEO_DEFAULTS.defaultDescription,
        email: COMPANY_INFO.generalEmail,
        areaServed: "IN",
        contactPoint: COMPANY_INFO.contacts.map((contact) => ({
          "@type": "ContactPoint",
          contactType: contact.role,
          name: contact.name,
          email: contact.email,
          telephone: contact.phone,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        })),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SEO_DEFAULTS.siteName,
        description: SEO_DEFAULTS.defaultDescription,
        publisher: {
          "@id": ORGANIZATION_ID,
        },
        inLanguage: "en",
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  category,
}: {
  name: string;
  description: string;
  path: string;
  category: string;
}) {
  const url = buildCanonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    serviceType: category,
    category,
    url,
    areaServed: "IN",
    provider: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildCaseStudySchema({
  title,
  description,
  path,
  image,
  date,
  venue,
  partner,
  category,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  date?: string;
  venue?: string;
  partner?: string;
  category: string;
}) {
  const url = buildCanonicalUrl(path);
  const resolvedImage = buildAbsoluteUrl(image);

  if (venue && date) {
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      "@id": `${url}#event`,
      name: title,
      description,
      url,
      image: resolvedImage,
      startDate: date,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: venue,
      },
      organizer: partner
        ? {
            "@type": "Organization",
            name: partner,
          }
        : {
            "@id": ORGANIZATION_ID,
          },
      about: category,
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name: title,
    headline: title,
    description,
    url,
    image: resolvedImage,
    genre: category,
    creator: {
      "@id": ORGANIZATION_ID,
    },
    ...(partner ? { sponsor: { "@type": "Organization", name: partner } } : {}),
    ...(date ? { dateCreated: date } : {}),
  };
}
