import type { Config } from "@netlify/functions";
import fs from "node:fs";
import path from "node:path";
import { hasAccess, unlockTarget, unlockUrl, withNext } from "../../lib/core";

const html = { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" };

// Locked case studies, as on the original host:
//   /work/<slug>     with a valid access cookie: the unlocked page from
//                    private/work/<slug>/index.html (bundled via included_files);
//                    without: 302 to /work/unlock?next=/work/<slug>
//   /work/unlock     the lock screen of the study named in ?next=
export default async (req: Request) => {
  const url = new URL(req.url);
  if (url.pathname.replace(/\/+$/, "") === "/work/unlock") {
    const { slug, next } = unlockTarget(url.search);
    const lock = await fetch(new URL(`/work/${slug}/index.html`, req.url));
    return new Response(withNext(await lock.text(), next), { status: lock.status, headers: html });
  }
  const slug = url.pathname.split("/").filter(Boolean)[1] ?? "";
  const secret = Netlify.env.get("COOKIE_SECRET") ?? "";
  if (secret && hasAccess(req.headers.get("cookie"), secret)) {
    for (const base of [process.cwd(), process.env.LAMBDA_TASK_ROOT ?? ""]) {
      const file = path.join(base, "private", "work", slug, "index.html");
      if (base && fs.existsSync(file)) return new Response(fs.readFileSync(file), { headers: html });
    }
  }
  return new Response(null, { status: 302, headers: { location: unlockUrl(url.pathname), "cache-control": "private, no-store" } });
};

export const config: Config = {
  path: ["/work/tbs", "/work/tbs/", "/work/tbs-dashboard", "/work/tbs-dashboard/", "/work/unlock", "/work/unlock/"],
  method: "GET",
};
