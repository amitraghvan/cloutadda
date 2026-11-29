import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppClientShell } from "@/components/layout/AppClientShell";
import { COMPANY_INFO } from "@/data/companyData";

export const viewport: Viewport = {
  themeColor: "#F4F4F4",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cloutadda.com"),
  title: {
    default: "CLOUT ADDA® — Creative & Culture Agency",
    template: "%s | CLOUT ADDA®",
  },
  description:
    "Clout Adda is a culture-driven creative agency connecting brands with modern audiences through social media marketing, PR & meme marketing, creator partnerships, live events, and podcasting.",
  keywords: [
    "CLOUT ADDA",
    "Creative Agency",
    "Brand Influence Agency",
    "Meme Marketing",
    "Influencer Marketing",
    "Social Media Marketing",
    "Live Experiences",
    "Podcasting Agency",
    "Culture Marketing",
    "Creator Partnerships",
  ],
  authors: [{ name: "CLOUT ADDA" }],
  creator: "CLOUT ADDA",
  publisher: "CLOUT ADDA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cloutadda.com",
    title: "CLOUT ADDA® — Make Your Brand Impossible to Ignore.",
    description:
      "We connect brands with culture, creators and conversations through strategic campaigns and unforgettable experiences.",
    siteName: "CLOUT ADDA®",
  },
  twitter: {
    card: "summary_large_image",
    title: "CLOUT ADDA® — Make Your Brand Impossible to Ignore.",
    description:
      "We connect brands with culture, creators and conversations through strategic campaigns and unforgettable experiences.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.name,
    legalName: COMPANY_INFO.name,
    alternateName: "Clout Adda Media",
    url: "https://cloutadda.com",
    logo: "https://cloutadda.com/icon.svg",
    slogan: COMPANY_INFO.tagline,
    description:
      "Clout Adda is a culture-driven creative agency connecting brands with modern audiences through social media marketing, PR & meme marketing, creator partnerships, live events, and podcasting.",
    email: COMPANY_INFO.generalEmail,
    contactPoint: COMPANY_INFO.contacts.map((contact) => ({
      "@type": "ContactPoint",
      contactType: contact.role,
      name: contact.name,
      email: contact.email,
      telephone: contact.phone,
    })),
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#F4F4F4] text-[#050505] font-sans antialiased selection:bg-[#E91E63] selection:text-white">
        <AppClientShell>{children}</AppClientShell>
      </body>
    </html>
  );
}
