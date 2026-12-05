import type { Config } from "@netlify/functions";
import fs from "node:fs";
import path from "node:path";
import { hasAccess } from "../../lib/core";

// Locked case studies: with a valid access cookie, serve the unlocked page
// from private/work/<slug>/index.html (bundled via included_files);
// otherwise serve the static lock page.
export default async (req: Request) => {
  const slug = new URL(req.url).pathname.split("/").filter(Boolean)[1] ?? "";
  const secret = Netlify.env.get("COOKIE_SECRET") ?? "";
  if (secret && /^[a-z0-9-]+$/i.test(slug) && hasAccess(req.headers.get("cookie"), secret)) {
    for (const base of [process.cwd(), process.env.LAMBDA_TASK_ROOT ?? ""]) {
      const file = path.join(base, "private", "work", slug, "index.html");
      if (base && fs.existsSync(file)) {
        return new Response(fs.readFileSync(file), {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
        });
      }
    }
  }
  const lockPage = await fetch(new URL(`/work/${slug}/index.html`, req.url));
  return new Response(lockPage.body, {
    status: lockPage.status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
  });
};

export const config: Config = {
  path: ["/work/tbs", "/work/tbs/", "/work/tbs-dashboard", "/work/tbs-dashboard/"],
  method: "GET",
};
