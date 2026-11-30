import type { MetadataRoute } from "next";
import { SERVICES_LIST } from "@/data/servicesData";
import { PORTFOLIO_LIST } from "@/data/portfolioData";
import { SEO_DEFAULTS, buildAbsoluteUrl, buildCanonicalUrl } from "@/lib/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: buildCanonicalUrl("/"),
      images: [buildAbsoluteUrl(SEO_DEFAULTS.defaultOgImage)],
    },
    {
      url: buildCanonicalUrl("/about"),
    },
    {
      url: buildCanonicalUrl("/services"),
    },
    {
      url: buildCanonicalUrl("/work"),
    },
    {
      url: buildCanonicalUrl("/contact"),
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_LIST.map((srv) => ({
    url: buildCanonicalUrl(`/services/${srv.slug}`),
  }));

  const portfolioRoutes: MetadataRoute.Sitemap = PORTFOLIO_LIST.map((proj) => ({
    url: buildCanonicalUrl(`/work/${proj.slug}`),
  }));

  return [...coreRoutes, ...serviceRoutes, ...portfolioRoutes];
}
