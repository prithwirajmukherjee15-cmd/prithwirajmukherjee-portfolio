import type { Config } from "@netlify/functions";
import { clientIp, guardChat, lockResponse } from "../../lib/guard";
import { SSE_HEADERS, scoutStream } from "../../lib/scout";

// Scout answers from the portfolio knowledge base in lib/scout.ts: no API key.
// Attacks trigger a lockdown (lib/guard.ts).
export default async (req: Request) => {
  const body: unknown = await req.json().catch(() => null);
  const checked = guardChat(clientIp(req), body);
  if ("lock" in checked) return lockResponse(checked.lock);
  return new Response(scoutStream(checked.messages), { headers: SSE_HEADERS });
};

export const config: Config = {
  path: "/api/chat",
  method: "POST",
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
