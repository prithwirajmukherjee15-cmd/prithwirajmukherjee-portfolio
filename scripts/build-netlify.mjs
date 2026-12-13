// Site build (Vercel and Netlify): copies site/ to dist-netlify/ and marks
// every page noindex.
import fs from "node:fs";
import path from "node:path";

const src = "site";
const out = "dist-netlify";
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });

// The original host answers /about with the page itself; Netlify would 301 it
// to /about/. A sibling about.html makes Netlify serve /about directly.
for (const file of fs.readdirSync(out, { recursive: true })) {
  const rel = String(file);
  if (path.basename(rel) !== "index.html" || rel === "index.html") continue;
  fs.copyFileSync(path.join(out, rel), path.join(out, `${path.dirname(rel)}.html`));
}

// ---- NOINDEX -------------------------------------------------------------
// Keeps search engines away for now (matches the X-Robots-Tag in vercel.json).
const meta = '<meta name="robots" content="noindex, nofollow">';
let pages = 0;
for (const file of fs.readdirSync(out, { recursive: true })) {
  if (!String(file).endsWith(".html")) continue;
  const p = path.join(out, String(file));
  const html = fs.readFileSync(p, "utf8").replace(/<head([^>]*)>/i, `<head$1>${meta}`);
  fs.writeFileSync(p, html);
  pages += 1;
}
console.log(`dist-netlify ready, ${pages} pages`);
// ---- /NOINDEX -----------------------------------------------------------
