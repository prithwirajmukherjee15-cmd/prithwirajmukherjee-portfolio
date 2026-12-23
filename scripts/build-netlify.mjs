// Site build (Vercel and Netlify): copies site/ to dist-netlify/.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const src = "site";
const out = "dist-netlify";
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });

// The CV's address changes with its content: /cv opens the PDF with
// ?v=<hash of the file>, so a phone or browser that saved an older CV
// fetches the new one instead of reopening its copy.
const cvPdf = path.join(out, "Prithwiraj-Mukherjee-CV.pdf");
const cvPage = path.join(out, "cv", "index.html");
if (fs.existsSync(cvPdf) && fs.existsSync(cvPage)) {
  const v = crypto.createHash("sha256").update(fs.readFileSync(cvPdf)).digest("hex").slice(0, 10);
  const page = fs.readFileSync(cvPage, "utf8").replace(/(?<!\.app)\/Prithwiraj-Mukherjee-CV\.pdf/g, `/Prithwiraj-Mukherjee-CV.pdf?v=${v}`);
  fs.writeFileSync(cvPage, page);
}

// The original host answers /about with the page itself; Netlify would 301 it
// to /about/. A sibling about.html makes Netlify serve /about directly.
for (const file of fs.readdirSync(out, { recursive: true })) {
  const rel = String(file);
  if (path.basename(rel) !== "index.html" || rel === "index.html") continue;
  fs.copyFileSync(path.join(out, rel), path.join(out, `${path.dirname(rel)}.html`));
}

// Visitor counts: Vercel Web Analytics, which sets no cookies. Only Vercel
// serves the script, so Netlify builds leave it out.
// Opening any page with ?notrack hides your own visits on that browser;
// ?notrack=0 counts them again.
const analytics = `<script>
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
(function(){try{var q=new URLSearchParams(location.search);if(q.has("notrack")){if(q.get("notrack")==="0")localStorage.removeItem("va-disable");else localStorage.setItem("va-disable","1")}}catch(e){}})();
window.va("beforeSend",function(e){try{if(localStorage.getItem("va-disable"))return null;var u=new URL(e.url);u.searchParams.delete("notrack");return Object.assign({},e,{url:u.toString()})}catch(x){return e}});
</script>
<script defer src="/_vercel/insights/script.js"></script>
`;
const htmlFiles = fs.readdirSync(out, { recursive: true }).map(String).filter((f) => f.endsWith(".html"));
if (process.env.VERCEL) {
  for (const rel of htmlFiles) {
    const file = path.join(out, rel);
    const html = fs.readFileSync(file, "utf8");
    // Only the first </head>: some pages carry another one inside a string.
    if (html.includes("</head>")) fs.writeFileSync(file, html.replace("</head>", `${analytics}</head>`));
  }
}

console.log(`dist-netlify ready, ${htmlFiles.length} pages${process.env.VERCEL ? ", with analytics" : ""}`);
