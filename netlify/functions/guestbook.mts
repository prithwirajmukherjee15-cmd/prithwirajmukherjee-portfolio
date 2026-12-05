import { getStore } from "@netlify/blobs";
import type { Config } from "@netlify/functions";
import { GUESTBOOK_PAGE, type GuestEntry, makeGuestEntry } from "../../lib/core";

// One blob per entry, keyed so that a plain sort lists the newest first.
// Writes never rewrite a shared key, so concurrent signatures can't clobber.
const store = () => getStore({ name: "guestbook", consistency: "strong" });
const newestFirstKey = (id: string) => `${String(9_999_999_999_999 - Date.now()).padStart(13, "0")}-${id}`;

async function payload() {
  const { blobs } = await store().list();
  const keys = blobs.map((b) => b.key).sort();
  const entries = (
    await Promise.all(keys.slice(0, GUESTBOOK_PAGE).map((k) => store().get(k, { type: "json" }) as Promise<GuestEntry | null>))
  ).filter((e): e is GuestEntry => e !== null);
  return { entries, total: keys.length };
}

export default async (req: Request) => {
  if (req.method === "GET") {
    return Response.json(await payload(), { headers: { "Cache-Control": "no-store" } });
  }
  const body: any = await req.json().catch(() => null);
  const entry = makeGuestEntry(body);
  if ("error" in entry) return Response.json(entry, { status: 400 });
  await store().setJSON(newestFirstKey(entry.id), entry);
  return Response.json(await payload());
};

export const config: Config = {
  path: "/api/guestbook",
  method: ["GET", "POST"],
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
