// Loads every page of the clone in Chromium at desktop and mobile widths,
// scrolls each to the bottom so lazy and scroll-driven content loads, and
// fails if any same-origin request 404s or a page throws.
//
//   node scripts/verify-site.mjs [baseUrl] [screenshotDir]
//
// baseUrl defaults to http://localhost:3000 (start the server first).
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.argv[2] ?? "http://localhost:3000";
const shots = process.argv[3];
const pages = [
  "/",
  "/about",
  "/playground",
  "/work/ikarus-configurator",
  "/work/ikarus-nest",
  "/work/tbs",
  "/work/tbs-dashboard",
  "/play/knight",
  "/play/pen-fight",
];
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: "localhost,127.0.0.1" } : undefined;
const browser = await chromium.launch({ proxy });
const problems = [];
for (const vp of viewports) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  for (const p of pages) {
    const page = await context.newPage();
    const origin = new URL(base).origin;
    page.on("response", (r) => {
      if (r.url().startsWith(origin) && r.status() >= 400) problems.push(`${vp.name} ${p}: ${r.status()} ${r.url()}`);
    });
    page.on("requestfailed", (r) => {
      if (r.url().startsWith(origin) && !/ERR_ABORTED/.test(r.failure()?.errorText ?? ""))
        problems.push(`${vp.name} ${p}: failed ${r.url()} ${r.failure()?.errorText}`);
    });
    page.on("pageerror", (e) => problems.push(`${vp.name} ${p}: pageerror ${e.message}`));
    await page.goto(base + p, { waitUntil: "load" });
    await page.waitForTimeout(800);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += Math.round(vp.height * 0.7)) {
      await page.mouse.wheel(0, Math.round(vp.height * 0.7));
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(800);
    if (shots) {
      fs.mkdirSync(shots, { recursive: true });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(600);
      const name = `${vp.name}${p === "/" ? "-home" : p.replaceAll("/", "-")}.png`;
      await page.screenshot({ path: path.join(shots, name) });
    }
    await page.close();
  }
  await context.close();
}
await browser.close();

// /api/speak answers 501 by design when no voice provider is configured.
// These three files are also missing (404) on the original site.
const knownMissing = ["/play/knight/assets/models/user/dragon/Floor_C.jpg", "/play/knight/music/golden-brown.mp3", "/play/knight/music/track.mp3"];
const real = problems.filter((m) => !m.includes("/api/speak") && !knownMissing.some((k) => m.includes(k)));
if (real.length) {
  console.error(real.join("\n"));
  process.exit(1);
}
console.log(`OK: ${pages.length} pages x ${viewports.length} viewports, no missing assets or page errors.`);
