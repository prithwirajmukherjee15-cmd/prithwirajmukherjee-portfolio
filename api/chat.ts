import { chatMessages } from "../lib/core.js";
import { SSE_HEADERS, scoutStream } from "../lib/scout.js";
import { limited, tooMany } from "../lib/vercel.js";

// Scout answers from the portfolio knowledge base in lib/scout.ts, so it
// needs no API key and never answers beyond what the site says.
export async function POST(req: Request) {
  if (limited(req, "chat", 30)) return tooMany();
  const body: any = await req.json().catch(() => null);
  const messages = chatMessages(body?.messages);
  if (!messages) return Response.json({ error: "Ask me something first." }, { status: 400 });
  return new Response(scoutStream(messages), { headers: SSE_HEADERS });
}
