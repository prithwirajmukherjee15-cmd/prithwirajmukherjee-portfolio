import type { Config, Context } from "@netlify/functions";
import { ACCESS_MAX_AGE_S, clean, safeEqual, safeNext, signAccess } from "../../lib/core";

// Password gate for locked case studies. The gate's script posts FormData
// and wants JSON; without JavaScript the plain form post gets a redirect.
export default async (req: Request, context: Context) => {
  const form = await req.formData().catch(() => null);
  const wantsJson = (req.headers.get("accept") ?? "").includes("application/json");
  const next = safeNext(form?.get("next"));
  const fail = (status: number, error: string) =>
    wantsJson
      ? Response.json({ error }, { status })
      : Response.redirect(new URL(`${next.split("#")[0]}?locked=1`, req.url), 303);

  const password = Netlify.env.get("CASE_STUDY_PASSWORD") ?? "";
  const secret = Netlify.env.get("COOKIE_SECRET") ?? "";
  const given = clean(form?.get("password"), 256);
  if (!password || !secret || !given || !safeEqual(given, password)) return fail(401, "That’s not it. Try again?");

  context.cookies.set({
    name: "case_access",
    value: signAccess(secret),
    httpOnly: true,
    secure: true,
    sameSite: "Lax",
    path: "/",
    expires: new Date(Date.now() + ACCESS_MAX_AGE_S * 1000),
  });
  return wantsJson ? Response.json({ next }) : Response.redirect(new URL(next, req.url), 303);
};

export const config: Config = {
  path: "/work/unlock",
  method: "POST",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
