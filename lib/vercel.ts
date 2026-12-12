// Shared helpers for the Vercel functions in api/: a small JSON store on a
// private Vercel Blob store, and a best-effort per-instance rate limiter.
import { get, list, put } from "@vercel/blob";

export async function putJSON(pathname: string, value: unknown) {
  await put(pathname, JSON.stringify(value), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
  });
}

export async function listPaths(prefix: string) {
  const paths: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    for (const b of page.blobs) paths.push(b.pathname);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return paths.sort();
}

export async function getJSON<T>(pathname: string): Promise<T | null> {
  const res = await get(pathname, { access: "private", useCache: false });
  if (!res || res.statusCode !== 200) return null;
  return (await new Response(res.stream).json().catch(() => null)) as T | null;
}

// Netlify enforced these limits at the edge; on Vercel Hobby this in-memory
// window is per function instance, so it slows abuse rather than stopping it.
const hits = new Map<string, number[]>();
export function limited(req: Request, bucket: string, max: number, windowMs = 60_000) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

export const tooMany = () => Response.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
