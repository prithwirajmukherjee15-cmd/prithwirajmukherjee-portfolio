// Netlify build: copies site/ to dist-netlify/ and labels every page as an
// unofficial copy of designedbybhupesh.in (visible notice + noindex), because
// the pages still carry Bhupesh Parmar's name, work and contact details.
// Once all of his content is replaced with your own, delete the LABEL block
// below (and the X-Robots-Tag header in netlify.toml).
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

// ---- LABEL ---------------------------------------------------------------
const meta = '<meta name="robots" content="noindex, nofollow">';
const notice =
  '<a href="https://designedbybhupesh.in/" rel="noopener" style="position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483647;padding:6px 12px;border-radius:999px;background:rgba(17,17,17,.82);color:#fff;font:500 12px/1.3 system-ui,sans-serif;text-decoration:none;letter-spacing:.01em;backdrop-filter:blur(6px);white-space:nowrap;pointer-events:auto">Unofficial clone of designedbybhupesh.in · content © Bhupesh Parmar</a>';
let labeled = 0;
for (const file of fs.readdirSync(out, { recursive: true })) {
  if (!String(file).endsWith(".html")) continue;
  // Last Bench and Air draw are Prithwiraj's: no clone notice on their pages.
  if (/^play[\\/](pen-fight|air-draw|task-board)([\\/]|\.html$)/.test(String(file))) continue;
  const p = path.join(out, String(file));
  let html = fs.readFileSync(p, "utf8");
  html = html.replace(/<head([^>]*)>/i, `<head$1>${meta}`);
  html = html.replace(/<\/body>(?![\s\S]*<\/body>)/i, `${notice}</body>`);
  fs.writeFileSync(p, html);
  labeled += 1;
}
console.log(`dist-netlify ready, ${labeled} pages labeled`);
// ---- /LABEL --------------------------------------------------------------
