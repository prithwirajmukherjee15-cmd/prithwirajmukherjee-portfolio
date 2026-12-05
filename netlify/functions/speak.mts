import type { Config } from "@netlify/functions";
import { clean } from "../../lib/core";

// Optional voice for the chat blob: proxies to TTS_ENDPOINT, which must answer
// { audio: base64 mp3, marks: [{ t, w }] }. Without it the blob stays silent.
export default async (req: Request) => {
  const url = Netlify.env.get("TTS_ENDPOINT");
  if (!url) return Response.json({ error: "Voice is not configured." }, { status: 501 });
  const body: any = await req.json().catch(() => null);
  const key = Netlify.env.get("TTS_API_KEY");
  try {
    const upstream = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...(key ? { authorization: `Bearer ${key}` } : {}) },
      body: JSON.stringify({ text: clean(body?.text, 1200) }),
    });
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { "content-type": "application/json" },
    });
  } catch {
    return Response.json({ error: "Voice failed." }, { status: 502 });
  }
};

export const config: Config = { path: "/api/speak", method: "POST" };
