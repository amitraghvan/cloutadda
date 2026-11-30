import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppClientShell } from "@/components/layout/AppClientShell";
import { COMPANY_INFO } from "@/data/companyData";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildRootSiteGraph } from "@/lib/structured-data";
import {
  IS_PREVIEW_DEPLOYMENT,
  SEO_DEFAULTS,
  SITE_URL,
  buildAbsoluteUrl,
} from "@/lib/seo-config";

export const viewport: Viewport = {
  themeColor: "#F4F4F4",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SEO_DEFAULTS.brandName,
  title: {
    default: SEO_DEFAULTS.defaultTitle,
    template: SEO_DEFAULTS.titleTemplate,
  },
  description: SEO_DEFAULTS.defaultDescription,
  authors: [{ name: COMPANY_INFO.name, url: SITE_URL }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: SEO_DEFAULTS.locale,
    url: SITE_URL,
    title: SEO_DEFAULTS.defaultTitle,
    description: SEO_DEFAULTS.defaultDescription,
    siteName: SEO_DEFAULTS.siteName,
    images: [
      {
        url: buildAbsoluteUrl(SEO_DEFAULTS.defaultOgImage),
        width: SEO_DEFAULTS.ogImageWidth,
        height: SEO_DEFAULTS.ogImageHeight,
        alt: "Clout Adda — Creative Agency for Brands, Creators & Culture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_DEFAULTS.defaultTitle,
    description: SEO_DEFAULTS.defaultDescription,
    images: [buildAbsoluteUrl(SEO_DEFAULTS.defaultOgImage)],
  },
  robots: {
    index: !IS_PREVIEW_DEPLOYMENT,
    follow: !IS_PREVIEW_DEPLOYMENT,
    googleBot: {
      index: !IS_PREVIEW_DEPLOYMENT,
      follow: !IS_PREVIEW_DEPLOYMENT,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.svg", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.json",
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootGraph = buildRootSiteGraph();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
        />
        <JsonLd data={rootGraph} />
      </head>
      <body className="bg-[#F4F4F4] text-[#050505] font-sans antialiased selection:bg-[#E91E63] selection:text-white">
        <AppClientShell>{children}</AppClientShell>
      </body>
    </html>
  );
}
