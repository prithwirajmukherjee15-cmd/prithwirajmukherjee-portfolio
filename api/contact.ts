import { forwardContact, makeContactMessage } from "../lib/core.js";
import { limited, putJSON, tooMany } from "../lib/vercel.js";

// Messages land in the private Blob store under contact/ (Vercel dashboard:
// Storage > Blob). Set CONTACT_WEBHOOK_URL to also forward each one.
export async function POST(req: Request) {
  if (limited(req, "contact", 5)) return tooMany();
  const body: any = await req.json().catch(() => null);
  const msg = makeContactMessage(body);
  if ("error" in msg) return Response.json(msg, { status: 400 });
  await putJSON(`contact/${msg.date}-${crypto.randomUUID()}.json`, msg);
  await forwardContact(msg, process.env.CONTACT_WEBHOOK_URL).catch((err) => console.error("contact webhook failed", err));
  return Response.json({ ok: true });
}
