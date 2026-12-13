// Site build (Vercel and Netlify): copies site/ to dist-netlify/.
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

const pages = fs.readdirSync(out, { recursive: true }).filter((f) => String(f).endsWith(".html")).length;
console.log(`dist-netlify ready, ${pages} pages`);
