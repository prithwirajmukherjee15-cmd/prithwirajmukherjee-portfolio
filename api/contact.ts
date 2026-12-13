import { emailContact, forwardContact, makeContactMessage } from "../lib/core.js";
import { limited, putJSON, tooMany } from "../lib/vercel.js";

// Each message is emailed to Prithwiraj (RESEND_API_KEY; CONTACT_EMAIL_TO to
// change the inbox) and kept in the private Blob store under contact/
// (Vercel dashboard: Storage > Blob) as a backup. CONTACT_WEBHOOK_URL also
// forwards each one. The visitor only sees an error if nothing worked.
export async function POST(req: Request) {
  if (limited(req, "contact", 5)) return tooMany();
  const body: any = await req.json().catch(() => null);
  const msg = makeContactMessage(body);
  if ("error" in msg) return Response.json(msg, { status: 400 });
  const [saved, emailed] = await Promise.allSettled([
    putJSON(`contact/${msg.date}-${crypto.randomUUID()}.json`, msg),
    emailContact(msg, { apiKey: process.env.RESEND_API_KEY, to: process.env.CONTACT_EMAIL_TO }),
  ]);
  if (saved.status === "rejected") console.error("contact save failed", saved.reason);
  if (emailed.status === "rejected") console.error("contact email failed", emailed.reason);
  await forwardContact(msg, process.env.CONTACT_WEBHOOK_URL).catch((err) => console.error("contact webhook failed", err));
  const ok = saved.status === "fulfilled" || (emailed.status === "fulfilled" && emailed.value);
  if (!ok) return Response.json({ error: "Couldn’t send that. Please email me directly." }, { status: 502 });
  return Response.json({ ok: true });
}
