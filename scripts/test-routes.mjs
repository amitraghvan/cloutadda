// Automated Route & SSR Accessibility Verification Script
const PORT = process.env.PORT || 3000;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const ROUTES_TO_TEST = [
  { path: "/", expectedText: "PART OF CULTURE." },
  { path: "/about", expectedText: "Five-Discipline Framework" },
  { path: "/services", expectedText: "Good Ideas Deserve Great" },
  { path: "/services/social-media-marketing", expectedText: "Social Media Marketing" },
  { path: "/services/pr-meme-marketing", expectedText: "Meme Lab" },
  { path: "/services/influencer-marketing", expectedText: "Verified Creators" },
  { path: "/services/social-events-marketing", expectedText: "Moment People" },
  { path: "/services/podcasting", expectedText: "Branded Podcasting" },
  { path: "/work", expectedText: "Selected Work" },
  { path: "/work/leadership-summit", expectedText: "National Leadership &amp; Policy Conclave" },
  { path: "/work/instaconfluence", expectedText: "Creator &amp; Digital Culture Confluence" },
  { path: "/work/bizfluence-2", expectedText: "Business &amp; Entrepreneurship Forum" },
  { path: "/work/myntra-glamfest", expectedText: "Youth Fashion &amp; Lifestyle Experience" },
  { path: "/work/coke-studio-bharat", expectedText: "Indian Music &amp; Cultural Showcase" },
  { path: "/contact", expectedText: "Something Happen" },
];

async function runTests() {
  console.log(`Starting automated route checks on ${BASE_URL}...\n`);
  let passed = 0;
  let failed = 0;

  for (const route of ROUTES_TO_TEST) {
    const url = `${BASE_URL}${route.path}`;
    try {
      const startTime = Date.now();
      const res = await fetch(url);
      const elapsed = Date.now() - startTime;
      const html = await res.text();

      if (res.status === 200 && html.includes(route.expectedText)) {
        console.log(
          `✓ [200 OK] ${route.path.padEnd(35)} (${elapsed}ms) - Verified "${route.expectedText}"`,
        );
        passed++;
      } else {
        console.error(
          `✗ [FAIL] ${route.path} - Status: ${res.status}, Contains text: ${html.includes(route.expectedText)}`,
        );
        failed++;
      }
    } catch (err) {
      console.error(`✗ [ERROR] ${route.path} - ${err.message}`);
      failed++;
    }
  }

  console.log(`\n========================================`);
  console.log(`Total Routes Tested: ${ROUTES_TO_TEST.length}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
