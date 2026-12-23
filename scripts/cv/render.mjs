// Renders the CV (scripts/cv/cv.html) to a one-page A4 PDF.
//
//   node scripts/cv/render.mjs [output.pdf]
//
// Default output: site/Prithwiraj-Mukherjee-CV.pdf. The text stays real,
// selectable text, so applicant tracking systems can read it. The script
// fails if the content no longer fits on one page.
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(process.argv[2] ?? path.join(here, "../../site/Prithwiraj-Mukherjee-CV.pdf"));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.goto("file://" + path.join(here, "cv.html"), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

const overflow = await page.evaluate(() => {
  const foot = document.querySelector(".foot").getBoundingClientRect();
  const last = [...document.querySelectorAll(".body, .projects")].map((e) => e.getBoundingClientRect().bottom);
  return Math.max(...last) - foot.top;
});
if (overflow > 0) {
  console.error(`The CV runs ${Math.ceil(overflow)}px into the footer. Shorten something.`);
  process.exitCode = 1;
}

await page.pdf({ path: out, width: "210mm", height: "297mm", printBackground: true, pageRanges: "1" });
await browser.close();
console.log(`Wrote ${out}${overflow > 0 ? " (overflowing)" : `, ${Math.floor(-overflow)}px to spare`}`);
