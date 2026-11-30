// Complete Production SEO Audit & Endpoint Validation Suite
const PORT = process.env.PORT || 3000;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const EXPECTED_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://cloutadda.com").replace(
  /\/+$/,
  "",
);

const ROUTES = [
  { path: "/", schemas: ["Organization", "WebSite", "FAQPage"] },
  { path: "/about", schemas: ["Organization", "WebSite", "BreadcrumbList", "AboutPage"] },
  { path: "/services", schemas: ["Organization", "WebSite", "BreadcrumbList", "CollectionPage"] },
  {
    path: "/services/social-media-marketing",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "Service"],
  },
  {
    path: "/services/pr-meme-marketing",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "Service", "FAQPage"],
  },
  {
    path: "/services/influencer-marketing",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "Service", "FAQPage"],
  },
  {
    path: "/services/social-events-marketing",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "Service"],
  },
  {
    path: "/services/podcasting",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "Service"],
  },
  { path: "/work", schemas: ["Organization", "WebSite", "BreadcrumbList", "CollectionPage"] },
  {
    path: "/work/leadership-summit",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "CreativeWork"],
  },
  {
    path: "/work/instaconfluence",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "CreativeWork"],
  },
  {
    path: "/work/bizfluence-2",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "CreativeWork"],
  },
  {
    path: "/work/myntra-glamfest",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "CreativeWork"],
  },
  {
    path: "/work/coke-studio-bharat",
    schemas: ["Organization", "WebSite", "BreadcrumbList", "CreativeWork"],
  },
  { path: "/contact", schemas: ["Organization", "WebSite", "BreadcrumbList", "ContactPage"] },
];

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function getTagMatch(html, regex) {
  const m = html.match(regex);
  return m ? decodeHtmlEntities(m[1].trim()) : null;
}

function collectSchemaTypes(node, out = new Set()) {
  if (!node || typeof node !== "object") return out;
  if (Array.isArray(node)) {
    for (const item of node) collectSchemaTypes(item, out);
    return out;
  }
  if (typeof node["@type"] === "string") {
    out.add(node["@type"]);
  } else if (Array.isArray(node["@type"])) {
    for (const t of node["@type"]) out.add(t);
  }
  if (Array.isArray(node["@graph"])) collectSchemaTypes(node["@graph"], out);
  return out;
}

async function main() {
  const failures = [];
  const titles = new Map();
  const descriptions = new Map();
  const internalLinks = new Set();

  console.log(`\n=== CLOUT ADDA PRODUCTION SEO AUDIT (${BASE_URL}) ===`);
  console.log(`Expected Canonical Origin: ${EXPECTED_ORIGIN}\n`);

  // Test 1: Sitemap validation
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  if (sitemapRes.status !== 200) failures.push(`/sitemap.xml status=${sitemapRes.status}`);
  if (!sitemapXml.includes("<urlset") || !sitemapXml.includes("http://www.sitemaps.org/schemas/sitemap/0.9")) {
    failures.push("/sitemap.xml missing valid urlset namespace");
  }
  if (/localhost|127\.0\.0\.1|vercel\.app/i.test(sitemapXml)) {
    failures.push("/sitemap.xml contains non-production host reference");
  }
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const uniqueLocs = new Set(locs);
  if (locs.length !== ROUTES.length || uniqueLocs.size !== locs.length) {
    failures.push(`/sitemap.xml expected ${ROUTES.length} unique URLs, got ${locs.length} (${uniqueLocs.size} unique)`);
  }
  for (const r of ROUTES) {
    const expectedLoc = r.path === "/" ? EXPECTED_ORIGIN : `${EXPECTED_ORIGIN}${r.path}`;
    if (!uniqueLocs.has(expectedLoc)) {
      failures.push(`/sitemap.xml missing route URL: ${expectedLoc}`);
    }
  }
  console.log(`✓ Test 1 — Sitemap: status=${sitemapRes.status}, URLs=${locs.length} unique`);

  // Test 2: Robots.txt validation
  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  const robotsTxt = await robotsRes.text();
  if (robotsRes.status !== 200) failures.push(`/robots.txt status=${robotsRes.status}`);
  if (!robotsTxt.includes("Allow: /")) failures.push("/robots.txt missing Allow: /");
  if (robotsTxt.includes("Disallow: /_next") || robotsTxt.includes("Disallow: /images")) {
    failures.push("/robots.txt accidentally blocks _next or images assets");
  }
  if (!robotsTxt.includes(`Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`)) {
    failures.push(`/robots.txt missing expected Sitemap URL (${EXPECTED_ORIGIN}/sitemap.xml)`);
  }
  console.log(`✓ Test 2 — Robots.txt: status=${robotsRes.status}, Sitemap directive verified`);

  // Test 3 & 4 & 5: Route-by-route metadata, canonicals, headings, JSON-LD, internal links
  for (const route of ROUTES) {
    const res = await fetch(`${BASE_URL}${route.path}`);
    const html = await res.text();
    if (res.status !== 200) {
      failures.push(`${route.path}: HTTP ${res.status}`);
      continue;
    }

    const expectedCanonical =
      route.path === "/" ? EXPECTED_ORIGIN : `${EXPECTED_ORIGIN}${route.path}`;

    const lang = getTagMatch(html, /<html[^>]+lang="([^"]+)"/i);
    const title = getTagMatch(html, /<title>([^<]+)<\/title>/i);
    const description =
      getTagMatch(html, /<meta[^>]+name="description"[^>]+content="([^"]+)"/i) ||
      getTagMatch(html, /<meta[^>]+content="([^"]+)"[^>]+name="description"/i);
    const canonical =
      getTagMatch(html, /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) ||
      getTagMatch(html, /<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i);
    const robotsMeta =
      getTagMatch(html, /<meta[^>]+name="robots"[^>]+content="([^"]+)"/i) ||
      getTagMatch(html, /<meta[^>]+content="([^"]+)"[^>]+name="robots"/i);
    const ogTitle =
      getTagMatch(html, /<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i) ||
      getTagMatch(html, /<meta[^>]+content="([^"]+)"[^>]+property="og:title"/i);
    const ogUrl =
      getTagMatch(html, /<meta[^>]+property="og:url"[^>]+content="([^"]+)"/i) ||
      getTagMatch(html, /<meta[^>]+content="([^"]+)"[^>]+property="og:url"/i);
    const ogImage =
      getTagMatch(html, /<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i) ||
      getTagMatch(html, /<meta[^>]+content="([^"]+)"[^>]+property="og:image"/i);
    const twitterCard =
      getTagMatch(html, /<meta[^>]+name="twitter:card"[^>]+content="([^"]+)"/i) ||
      getTagMatch(html, /<meta[^>]+content="([^"]+)"[^>]+name="twitter:card"/i);

    if (lang !== "en") failures.push(`${route.path}: invalid html lang=${lang}`);
    if (!title) failures.push(`${route.path}: missing <title>`);
    else {
      if (title.includes("CLOUT ADDA® | CLOUT ADDA®")) {
        failures.push(`${route.path}: duplicate brand suffix in title "${title}"`);
      }
      if (titles.has(title)) {
        failures.push(`${route.path}: duplicate title also used on ${titles.get(title)}`);
      }
      titles.set(title, route.path);
    }

    if (!description) failures.push(`${route.path}: missing meta description`);
    else {
      if (descriptions.has(description)) {
        failures.push(`${route.path}: duplicate meta description also used on ${descriptions.get(description)}`);
      }
      descriptions.set(description, route.path);
    }

    if (canonical !== expectedCanonical) {
      failures.push(`${route.path}: canonical mismatch (got "${canonical}", expected "${expectedCanonical}")`);
    }
    if (!robotsMeta || !robotsMeta.includes("index") || robotsMeta.includes("noindex")) {
      failures.push(`${route.path}: invalid robots meta="${robotsMeta}"`);
    }
    if (!ogTitle || !ogUrl || !ogImage || twitterCard !== "summary_large_image") {
      failures.push(`${route.path}: incomplete OG/Twitter tags`);
    }

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) failures.push(`${route.path}: expected 1 <h1>, found ${h1Count}`);

    // Parse all JSON-LD blocks
    const jsonLdMatches = [
      ...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ];
    const foundTypes = new Set();
    for (const m of jsonLdMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        collectSchemaTypes(parsed, foundTypes);
      } catch (e) {
        failures.push(`${route.path}: invalid JSON-LD (${e.message})`);
      }
    }
    for (const reqSchema of route.schemas) {
      if (!foundTypes.has(reqSchema)) {
        failures.push(`${route.path}: missing required schema "${reqSchema}" (found: ${[...foundTypes].join(", ")})`);
      }
    }

    // Collect internal hrefs
    for (const lm of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      internalLinks.add(lm[1]);
    }
  }
  console.log(`✓ Tests 3 & 4 — Metadata, Canonicals & JSON-LD checked across ${ROUTES.length} routes`);

  // Verify 404 route sets noindex
  const notFoundRes = await fetch(`${BASE_URL}/this-route-does-not-exist-404`);
  const notFoundHtml = await notFoundRes.text();
  if (notFoundRes.status !== 404 || !/noindex/i.test(notFoundHtml)) {
    failures.push(`404 page check failed (status=${notFoundRes.status}, hasNoindex=${/noindex/i.test(notFoundHtml)})`);
  }

  // Test 5: Verify every discovered internal link resolves cleanly
  for (const href of internalLinks) {
    if (/\.(svg|png|jpg|jpeg|webp|json|ico)$/i.test(href) || href.startsWith("/_next")) continue;
    const r = await fetch(`${BASE_URL}${href}`);
    if (r.status !== 200) failures.push(`Broken internal link: ${href} -> HTTP ${r.status}`);
  }
  console.log(`✓ Test 5 — Internal links verified (${internalLinks.size} internal paths checked)`);

  // Test 6: Icons, Web Manifest & Default OG Image
  const assetChecks = [
    { path: "/images/og/clout-adda-og.png", mime: "image/png" },
    { path: "/icon.svg", mime: "image/svg+xml" },
    { path: "/apple-icon.svg", mime: "image/svg+xml" },
    { path: "/manifest.json", mime: "application/json" },
  ];
  for (const a of assetChecks) {
    const r = await fetch(`${BASE_URL}${a.path}`);
    const ct = r.headers.get("content-type") || "";
    if (r.status !== 200 || !ct.includes(a.mime)) {
      failures.push(`Asset check failed for ${a.path}: status=${r.status}, content-type=${ct}`);
    }
  }
  console.log(`✓ Test 6 — OG image, SVG icons, and manifest.json verified`);

  if (failures.length > 0) {
    console.error("\n✗ SEO AUDIT FAILURES:");
    for (const f of failures) console.error(" -", f);
    process.exit(1);
  }

  console.log("\n=== ALL PRODUCTION SEO CHECKS PASSED ===\n");
}

main().catch((err) => {
  console.error("SEO verification suite crashed:", err);
  process.exit(1);
});
