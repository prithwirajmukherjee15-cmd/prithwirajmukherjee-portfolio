// Renders the LinkedIn banner (scripts/banner/linkedin.html) to a PNG at
// twice LinkedIn's 1584 x 396 size, so it stays sharp on high-density screens.
//
//   node scripts/banner/render.mjs [output.png]
//
// Keep anything important out of the bottom-left corner: the profile photo
// covers it on desktop and on phones.
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(process.argv[2] ?? path.join(here, "linkedin-banner.png"));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: 2 });
await page.goto("file://" + path.join(here, "linkedin.html"), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: out, type: "png" });
await browser.close();
console.log(`Wrote ${out}`);
