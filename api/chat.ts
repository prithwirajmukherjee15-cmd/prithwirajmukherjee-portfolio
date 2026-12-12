import Anthropic from "@anthropic-ai/sdk";
import { CONTEXT_PAGES, DEFAULT_CHAT_MODEL, DEFAULT_CONTACT_EMAIL, chatEvents, chatMessages, systemPrompt } from "../lib/core.js";
import { limited, tooMany } from "../lib/vercel.js";

let cachedSystem: string | null = null;

/** Reads the deployed pages once per function instance to build the prompt. */
async function getSystem(origin: string, contactEmail: string) {
  if (cachedSystem) return cachedSystem;
  const pages = await Promise.all(
    CONTEXT_PAGES.map(async (path) => {
      const res = await fetch(new URL(path, origin));
      return { path, html: res.ok ? await res.text() : "" };
    }),
  );
  cachedSystem = systemPrompt(pages, contactEmail);
  return cachedSystem;
}

export async function POST(req: Request) {
  const contactEmail = process.env.CONTACT_EMAIL ?? DEFAULT_CONTACT_EMAIL;
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: `The assistant is offline right now. Email ${contactEmail} instead.` }, { status: 503 });
  }
  if (limited(req, "chat", 20)) return tooMany();
  const body: any = await req.json().catch(() => null);
  const messages = chatMessages(body?.messages);
  if (!messages) return Response.json({ error: "Ask me something first." }, { status: 400 });

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const model = process.env.CHAT_MODEL ?? DEFAULT_CHAT_MODEL;
  const system = await getSystem(new URL(req.url).origin, contactEmail);
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      for await (const event of chatEvents(client, model, system, messages, req.signal)) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform" },
  });
}
