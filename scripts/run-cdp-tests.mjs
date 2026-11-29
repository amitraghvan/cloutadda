import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9222;
const APP_PORT = process.env.PORT || 3000;
const BASE_URL = `http://127.0.0.1:${APP_PORT}`;
const EVIDENCE_DIR = path.resolve(process.cwd(), "test-evidence");

if (!fs.existsSync(EVIDENCE_DIR)) {
  fs.mkdirSync(EVIDENCE_DIR, { recursive: true });
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  console.log("=== CLOUT ADDA 2.0 AUTOMATED BROWSER VERIFICATION SUITE ===");

  const chromeProc = spawn(CHROME_PATH, [
    "--headless=new",
    `--remote-debugging-port=${PORT}`,
    "--use-gl=angle",
    "--no-sandbox",
    "--window-size=1440,900",
    "about:blank",
  ]);

  let isKilled = false;
  const cleanup = () => {
    if (!isKilled) {
      isKilled = true;
      try {
        chromeProc.kill();
      } catch {}
    }
  };
  process.on("exit", cleanup);
  process.on("SIGINT", cleanup);
  process.on("SIGTERM", cleanup);

  let versionData = null;
  for (let i = 0; i < 30; i++) {
    await wait(300);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) {
        versionData = await res.json();
        break;
      }
    } catch {}
  }

  if (!versionData) {
    console.error("Failed to connect to Chrome DevTools endpoint.");
    cleanup();
    process.exit(1);
  }

  const newTabRes = await fetch(
    `http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(BASE_URL)}`,
    { method: "PUT" },
  );
  const tabData = await newTabRes.json();
  const ws = new WebSocket(tabData.webSocketDebuggerUrl);

  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let msgId = 1;
  const callbacks = new Map();
  const uncaughtErrors = [];
  const consoleErrors = [];

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.id && callbacks.has(data.id)) {
      const { resolve, reject } = callbacks.get(data.id);
      callbacks.delete(data.id);
      if (data.error) reject(data.error);
      else resolve(data.result);
    }
    if (data.method === "Runtime.consoleAPICalled" && data.params.type === "error") {
      const args = data.params.args.map((a) => a.value || a.description || "");
      consoleErrors.push(args.join(" "));
    }
    if (data.method === "Runtime.exceptionThrown") {
      uncaughtErrors.push(data.params.exceptionDetails);
    }
  };

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = msgId++;
      callbacks.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("DOM.enable");

  const evaluate = async (expr) => {
    const res = await send("Runtime.evaluate", {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    return res.result ? res.result.value : null;
  };

  const saveScreenshot = async (filename) => {
    const res = await send("Page.captureScreenshot", { format: "png" });
    const buffer = Buffer.from(res.data, "base64");
    const filepath = path.join(EVIDENCE_DIR, filename);
    fs.writeFileSync(filepath, buffer);
    console.log(`Screenshot saved: ${filename} (${(buffer.length / 1024).toFixed(1)} KB)`);
  };

  const navigate = async (urlPath) => {
    await send("Page.navigate", { url: `${BASE_URL}${urlPath}` });
    await wait(1100);
  };

  // Desktop 1440x900
  await navigate("/");
  await wait(800);

  const heroHeadline = await evaluate(`document.querySelector("h1")?.innerText`);
  const bodyBg = await evaluate(`window.getComputedStyle(document.body).backgroundColor`);
  const desktopOverflow = await evaluate(
    `document.documentElement.scrollWidth > window.innerWidth`,
  );
  console.log(`Hero Headline: "${heroHeadline?.replace(/\n/g, " ")}"`);
  console.log(`Body Background: ${bodyBg}`);
  console.log(`Desktop Horizontal Overflow: ${desktopOverflow}`);
  await saveScreenshot("01-desktop-hero.png");

  await evaluate(`window.scrollTo({ top: 920, behavior: 'instant' });`);
  await wait(900);
  await saveScreenshot("02-desktop-trust-services.png");

  await evaluate(`window.scrollTo({ top: 1950, behavior: 'instant' });`);
  await wait(700);
  await saveScreenshot("03-desktop-process-work.png");

  await evaluate(`window.scrollTo({ top: 3400, behavior: 'instant' });`);
  await wait(700);
  await saveScreenshot("04-desktop-creators-capabilities.png");

  await evaluate(`window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });`);
  await wait(700);
  await saveScreenshot("05-desktop-cta-footer.png");

  await navigate("/about");
  await saveScreenshot("06-about-page.png");

  await navigate("/services");
  await saveScreenshot("07-services-page.png");

  await navigate("/services/pr-meme-marketing");
  await saveScreenshot("08-service-pr-meme.png");

  await navigate("/work");
  await saveScreenshot("09-work-archive.png");

  await navigate("/work/coke-studio-bharat");
  await saveScreenshot("10-case-study-coke-studio.png");

  await navigate("/contact");
  await saveScreenshot("11-contact-page.png");

  // Mobile 390x844
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });

  await navigate("/");
  await wait(800);
  const mobileOverflow = await evaluate(
    `document.documentElement.scrollWidth > window.innerWidth`,
  );
  console.log(`Mobile Horizontal Overflow: ${mobileOverflow ? "YES (BUG)" : "NO (CLEAN)"}`);
  await saveScreenshot("12-mobile-hero-390px.png");

  await evaluate(`window.scrollTo({ top: 950, behavior: 'instant' });`);
  await wait(600);
  await saveScreenshot("13-mobile-services-390px.png");

  console.log(`Console Errors: ${consoleErrors.length}, Uncaught Errors: ${uncaughtErrors.length}`);
  if (consoleErrors.length > 0) console.error("Console Errors:", consoleErrors);
  if (uncaughtErrors.length > 0) console.error("Uncaught Errors:", uncaughtErrors);

  ws.close();
  cleanup();
  process.exit(mobileOverflow || desktopOverflow || uncaughtErrors.length > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error("Test Suite Runner Error:", err);
  process.exit(1);
});
