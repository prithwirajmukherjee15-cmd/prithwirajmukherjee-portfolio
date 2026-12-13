import { clientIp, guardChat, lockResponse } from "../lib/guard.js";
import { SSE_HEADERS, scoutStream } from "../lib/scout.js";

// Scout answers from the portfolio knowledge base in lib/scout.ts, so it
// needs no API key and never answers beyond what the site says. Injection
// attempts, probing, payloads, tampering and flooding trigger a lockdown
// (lib/guard.ts).
export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null);
  const checked = guardChat(clientIp(req), body);
  if ("lock" in checked) return lockResponse(checked.lock);
  return new Response(scoutStream(checked.messages), { headers: SSE_HEADERS });
}
