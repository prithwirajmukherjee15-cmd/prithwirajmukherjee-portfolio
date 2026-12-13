import type { Config } from "@netlify/functions";
import { chatMessages } from "../../lib/core";
import { SSE_HEADERS, scoutStream } from "../../lib/scout";

// Scout answers from the portfolio knowledge base in lib/scout.ts: no API key.
export default async (req: Request) => {
  const body: any = await req.json().catch(() => null);
  const messages = chatMessages(body?.messages);
  if (!messages) return Response.json({ error: "Ask me something first." }, { status: 400 });
  return new Response(scoutStream(messages), { headers: SSE_HEADERS });
};

export const config: Config = {
  path: "/api/chat",
  method: "POST",
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
