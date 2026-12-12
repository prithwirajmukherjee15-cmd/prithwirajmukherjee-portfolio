import { GUESTBOOK_PAGE, type GuestEntry, makeGuestEntry } from "../lib/core.js";
import { getJSON, limited, listPaths, putJSON, tooMany } from "../lib/vercel.js";

// One blob per entry, keyed so that a plain sort lists the newest first.
const PREFIX = "guestbook/";
const newestFirstKey = (id: string) => `${PREFIX}${String(9_999_999_999_999 - Date.now()).padStart(13, "0")}-${id}.json`;

async function payload() {
  const paths = await listPaths(PREFIX);
  const entries = (await Promise.all(paths.slice(0, GUESTBOOK_PAGE).map((p) => getJSON<GuestEntry>(p)))).filter(
    (e): e is GuestEntry => e !== null,
  );
  return { entries, total: paths.length };
}

export async function GET() {
  return Response.json(await payload(), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  if (limited(req, "guestbook", 60)) return tooMany();
  const body: any = await req.json().catch(() => null);
  const entry = makeGuestEntry(body);
  if ("error" in entry) return Response.json(entry, { status: 400 });
  await putJSON(newestFirstKey(entry.id), entry);
  return Response.json(await payload());
}
