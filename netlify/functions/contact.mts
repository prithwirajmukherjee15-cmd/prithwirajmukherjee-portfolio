import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { forwardContact, makeContactMessage } from "../../lib/core";

// Messages land in the "contact" blob store (Netlify UI: Data & Storage >
// Blobs). Set CONTACT_WEBHOOK_URL to also forward each one.
export default async (req: Request, context: Context) => {
  const body: any = await req.json().catch(() => null);
  const msg = makeContactMessage(body);
  if ("error" in msg) return Response.json(msg, { status: 400 });
  await getStore("contact").setJSON(`${msg.date}-${crypto.randomUUID()}`, msg);
  context.waitUntil(
    forwardContact(msg, Netlify.env.get("CONTACT_WEBHOOK_URL")).catch((err) => console.error("contact webhook failed", err)),
  );
  return Response.json({ ok: true });
};

export const config: Config = {
  path: "/api/contact",
  method: "POST",
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
