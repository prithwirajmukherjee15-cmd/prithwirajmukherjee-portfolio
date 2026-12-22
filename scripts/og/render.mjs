// Renders the link-preview images (Open Graph cards) from the HTML designs in
// this folder into site/assets/og/*.jpg, 1200x630, the size LinkedIn,
// WhatsApp and X use. Each page's <meta property="og:image"> points at one.
//
//   node scripts/og/render.mjs            all five
//   node scripts/og/render.mjs dropdial   just one
//
// Keep each JPEG under about 300 KB: WhatsApp often drops bigger previews.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, "../../site/assets/og");
const only = process.argv.slice(2);
const designs = fs.readdirSync(here).filter((f) => f.endsWith(".html"))
  .map((f) => f.replace(/\.html$/, ""))
  .filter((n) => !only.length || only.includes(n));

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const name of designs) {
  await page.goto("file://" + path.join(here, `${name}.html`));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const file = path.join(out, `${name}.jpg`);
  await page.screenshot({ path: file, type: "jpeg", quality: 90 });
  const kb = Math.round(fs.statSync(file).size / 1024);
  console.log(`${name}.jpg  ${kb} KB${kb > 300 ? "  (over 300 KB: WhatsApp may skip it)" : ""}`);
}
await browser.close();
