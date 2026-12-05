import Anthropic from "@anthropic-ai/sdk";
import type { Config } from "@netlify/functions";
import { CONTEXT_PAGES, DEFAULT_CHAT_MODEL, DEFAULT_CONTACT_EMAIL, chatEvents, chatMessages, systemPrompt } from "../../lib/core";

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

export default async (req: Request) => {
  const contactEmail = Netlify.env.get("CONTACT_EMAIL") ?? DEFAULT_CONTACT_EMAIL;
  if (!Netlify.env.get("ANTHROPIC_API_KEY")) {
    return Response.json({ error: `The assistant is offline right now. Email ${contactEmail} instead.` }, { status: 503 });
  }
  const body: any = await req.json().catch(() => null);
  const messages = chatMessages(body?.messages);
  if (!messages) return Response.json({ error: "Ask me something first." }, { status: 400 });

  const client = new Anthropic({ apiKey: Netlify.env.get("ANTHROPIC_API_KEY") });
  const model = Netlify.env.get("CHAT_MODEL") ?? DEFAULT_CHAT_MODEL;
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
};

export const config: Config = {
  path: "/api/chat",
  method: "POST",
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
