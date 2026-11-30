import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/companyData";

const FALLBACK_SITE_URL = "https://cloutadda.com";

const FORBIDDEN_PROD_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\.0\.0\.1$/,
  /^0\.0\.0\.0$/,
  /^::1$/,
  /\.local$/i,
];

function normalizeSiteUrl(rawUrl?: string): string {
  const candidate = (rawUrl || "").trim() || FALLBACK_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`;

  let parsed: URL;
  try {
    parsed = new URL(withProtocol);
  } catch {
    throw new Error(`[SEO Config] Invalid NEXT_PUBLIC_SITE_URL: "${candidate}"`);
  }

  const hostname = parsed.hostname.replace(/^www\./i, "");
  const isProdDeployment =
    process.env.VERCEL_ENV === "production" || process.env.STRICT_SEO_DOMAIN === "true";

  if (isProdDeployment) {
    if (parsed.protocol !== "https:") {
      throw new Error(
        `[SEO Config] Production canonical URL must use HTTPS. Received: "${parsed.origin}"`,
      );
    }
    if (FORBIDDEN_PROD_HOST_PATTERNS.some((pattern) => pattern.test(hostname))) {
      throw new Error(
        `[SEO Config] Forbidden non-public canonical hostname in production: "${hostname}"`,
      );
    }
    if (/\.vercel\.app$/i.test(hostname) && process.env.ALLOW_VERCEL_CANONICAL !== "true") {
      throw new Error(
        `[SEO Config] Temporary vercel.app hostname ("${hostname}") cannot be used as production canonical unless ALLOW_VERCEL_CANONICAL="true". Configure NEXT_PUBLIC_SITE_URL with your custom domain.`,
      );
    }
  }

  // Canonicalize strictly to HTTPS non-www origin without trailing slash (unless local http)
  const cleanProtocol = isProdDeployment ? "https:" : parsed.protocol;
  const portPart = parsed.port ? `:${parsed.port}` : "";
  return `${cleanProtocol}//${hostname}${portPart}`.replace(/\/+$/, "");
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const IS_PREVIEW_DEPLOYMENT =
  process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_ENV === "development" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

export const SEO_DEFAULTS = {
  siteUrl: SITE_URL,
  siteName: COMPANY_INFO.registered,
  brandName: "Clout Adda",
  legalName: COMPANY_INFO.name,
  defaultTitle: "Clout Adda | Creative Agency for Brands, Creators & Culture",
  titleTemplate: `%s | ${COMPANY_INFO.registered}`,
  defaultDescription:
    "Clout Adda connects brands with culture, creators and conversations through social media marketing, PR & meme marketing, influencer partnerships, social events and branded podcasts.",
  defaultOgImage: "/images/og/clout-adda-og.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  logoPath: "/icon.svg",
  locale: "en_IN",
  generalEmail: COMPANY_INFO.generalEmail,
} as const;

export function buildCanonicalUrl(pathname: string = "/"): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (cleanPath === "/") return SITE_URL;
  return `${SITE_URL}${cleanPath.replace(/\/+$/, "")}`;
}

export function buildAbsoluteUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const cleanAsset = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${SITE_URL}${cleanAsset}`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogImage = SEO_DEFAULTS.defaultOgImage,
  ogType = "website",
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonical = buildCanonicalUrl(path);
  const resolvedOgTitle = ogTitle ?? `${title} | ${SEO_DEFAULTS.siteName}`;
  const resolvedOgDescription = ogDescription ?? description;
  const resolvedImage = buildAbsoluteUrl(ogImage);
  const shouldIndex = !noIndex && !IS_PREVIEW_DEPLOYMENT;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: {
      index: shouldIndex,
      follow: shouldIndex,
      googleBot: {
        index: shouldIndex,
        follow: shouldIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: ogType,
      locale: SEO_DEFAULTS.locale,
      url: canonical,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      siteName: SEO_DEFAULTS.siteName,
      images: [
        {
          url: resolvedImage,
          width: SEO_DEFAULTS.ogImageWidth,
          height: SEO_DEFAULTS.ogImageHeight,
          alt: `${title} — Clout Adda`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [resolvedImage],
    },
  };
}
