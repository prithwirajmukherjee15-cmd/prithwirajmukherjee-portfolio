import Anthropic from "@anthropic-ai/sdk";
import express, { type Request } from "express";
import fs from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CONTEXT_PAGES,
  DEFAULT_CHAT_MODEL,
  DEFAULT_CONTACT_EMAIL,
  GUESTBOOK_PAGE,
  type GuestEntry,
  chatEvents,
  chatMessages,
  clean,
  forwardContact,
  makeContactMessage,
  makeGuestEntry,
  systemPrompt,
} from "../lib/core";

/*
 * Serves the cloned portfolio (static pages in site/) and re-implements the
 * backend routes its scripts call:
 *   GET/POST /api/guestbook  guestbook wall
 *   POST     /api/contact    contact sheet
 *   POST     /api/chat       "Ask Scout" blob (streamed answers)
 *   POST     /api/speak      voice for the blob (optional, see below)
 * The same routes exist as Netlify Functions in netlify/functions/.
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = fs.existsSync(path.resolve(here, "..", "site")) ? path.resolve(here, "..") : path.resolve(here);
const SITE_DIR = process.env.SITE_DIR ?? path.join(repoRoot, "site");
const DATA_DIR = process.env.DATA_DIR ?? path.join(repoRoot, "data");

const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? DEFAULT_CONTACT_EMAIL;
const CHAT_MODEL = process.env.CHAT_MODEL ?? DEFAULT_CHAT_MODEL;

fs.mkdirSync(DATA_DIR, { recursive: true });

function readJson<T>(file: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as T;
  } catch {
    return fallback;
  }
}

function writeJson(file: string, value: unknown) {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
  fs.renameSync(tmp, file);
}

/** Tiny per-IP fixed-window rate limiter. */
function limiter(limit: number, windowMs: number) {
  const hits = new Map<string, { n: number; reset: number }>();
  return (req: Request) => {
    const key = req.ip ?? "unknown";
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || entry.reset < now) {
      hits.set(key, { n: 1, reset: now + windowMs });
      return true;
    }
    entry.n += 1;
    return entry.n <= limit;
  };
}

const GUESTBOOK_FILE = path.join(DATA_DIR, "guestbook.json");

function guestbookPayload() {
  const entries = readJson<GuestEntry[]>(GUESTBOOK_FILE, []);
  return { entries: entries.slice(0, GUESTBOOK_PAGE), total: entries.length };
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  app.set("trust proxy", true);
  app.disable("x-powered-by");
  app.use(express.json({ limit: "64kb" }));
  app.use(express.urlencoded({ extended: false, limit: "16kb" }));

  // Guestbook ------------------------------------------------------------
  const guestLimit = limiter(5, 10 * 60 * 1000);
  app.get("/api/guestbook", (_req, res) => {
    res.set("Cache-Control", "no-store").json(guestbookPayload());
  });
  app.post("/api/guestbook", (req, res) => {
    if (!guestLimit(req)) return void res.status(429).json({ error: "Easy there. Try again in a few minutes." });
    const entry = makeGuestEntry(req.body);
    if ("error" in entry) return void res.status(400).json(entry);
    const entries = readJson<GuestEntry[]>(GUESTBOOK_FILE, []);
    entries.unshift(entry);
    writeJson(GUESTBOOK_FILE, entries);
    res.json(guestbookPayload());
  });

  // Contact ----------------------------------------------------------------
  // Stored in data/contact.jsonl; CONTACT_WEBHOOK_URL also forwards each one.
  const contactLimit = limiter(5, 10 * 60 * 1000);
  app.post("/api/contact", (req, res) => {
    if (!contactLimit(req))
      return void res.status(429).json({ error: "Too many messages. Try again soon.", fallback: "mailto" });
    const msg = makeContactMessage(req.body);
    if ("error" in msg) return void res.status(400).json(msg);
    fs.appendFileSync(path.join(DATA_DIR, "contact.jsonl"), `${JSON.stringify(msg)}\n`);
    forwardContact(msg, process.env.CONTACT_WEBHOOK_URL).catch((err) => console.error("contact webhook failed", err));
    res.json({ ok: true });
  });

  // Ask-Scout chat ----------------------------------------------------------
  const chatLimit = limiter(40, 60 * 60 * 1000);
  const anthropic = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;
  const system = systemPrompt(
    CONTEXT_PAGES.map((p) => {
      const file = path.join(SITE_DIR, p, "index.html");
      return { path: p, html: fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "" };
    }),
    CONTACT_EMAIL,
  );
  app.post("/api/chat", async (req, res) => {
    if (!chatLimit(req)) return void res.status(429).json({ error: "That’s a lot of questions. Try again in a bit." });
    if (!anthropic)
      return void res.status(503).json({ error: `The assistant is offline right now. Email ${CONTACT_EMAIL} instead.` });
    const messages = chatMessages(req.body?.messages);
    if (!messages) return void res.status(400).json({ error: "Ask me something first." });

    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    });
    const abort = new AbortController();
    req.on("close", () => abort.abort());
    for await (const event of chatEvents(anthropic, CHAT_MODEL, system, messages, abort.signal)) {
      res.write(`data: ${JSON.stringify(event)}\n\n`);
    }
    res.write("data: [DONE]\n\n");
    res.end();
  });

  // Voice for the chat blob. The original used a hosted text-to-speech
  // service that returns { audio: base64 mp3, marks: [{ t, w }] }. Without a
  // configured provider the blob stays silent.
  app.post("/api/speak", async (req, res) => {
    const url = process.env.TTS_ENDPOINT;
    if (!url) return void res.status(501).json({ error: "Voice is not configured." });
    try {
      const upstream = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(process.env.TTS_API_KEY ? { authorization: `Bearer ${process.env.TTS_API_KEY}` } : {}),
        },
        body: JSON.stringify({ text: clean(req.body?.text, 1200) }),
      });
      res.status(upstream.status).type("application/json").send(await upstream.text());
    } catch {
      res.status(502).json({ error: "Voice failed." });
    }
  });

  // Static site ------------------------------------------------------------
  app.use(
    express.static(SITE_DIR, {
      extensions: ["html"],
      redirect: false,
      setHeaders(res, file) {
        if (file.includes(`${path.sep}_astro${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    }),
  );
  // /about and /about/ both serve about/index.html, like the original host.
  app.get("*", (req, res, nextFn) => {
    const rel = decodeURIComponent(req.path).replace(/\/+$/, "");
    const file = path.join(SITE_DIR, rel, "index.html");
    if (file.startsWith(SITE_DIR) && fs.existsSync(file)) return void res.sendFile(file);
    nextFn();
  });
  app.use((_req, res) => {
    res.status(404).sendFile(path.join(SITE_DIR, "404.html"));
  });

  const port = Number(process.env.PORT) || 3000;
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    if (!anthropic) console.log("ANTHROPIC_API_KEY not set: /api/chat answers with an offline message.");
  });
}

startServer().catch((err) => {
  console.error(err);
  process.exit(1);
});
