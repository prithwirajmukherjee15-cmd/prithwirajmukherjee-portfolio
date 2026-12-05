import Anthropic from "@anthropic-ai/sdk";
import express, { type Request, type Response } from "express";
import crypto from "node:crypto";
import fs from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

/*
 * Serves the cloned portfolio (static pages in site/) and re-implements the
 * backend routes its scripts call:
 *   GET/POST /api/guestbook  guestbook wall
 *   POST     /api/contact    contact sheet
 *   POST     /api/chat       "Ask me anything" blob (streamed answers)
 *   POST     /api/speak      voice for the blob (optional, see below)
 *   POST     /work/unlock    password gate on locked case studies
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = fs.existsSync(path.resolve(here, "..", "site"))
  ? path.resolve(here, "..")
  : path.resolve(here);
const SITE_DIR = process.env.SITE_DIR ?? path.join(repoRoot, "site");
const PRIVATE_DIR = process.env.PRIVATE_DIR ?? path.join(repoRoot, "private");
const DATA_DIR = process.env.DATA_DIR ?? path.join(repoRoot, "data");

const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "designs.bhupesh@gmail.com";
const CASE_PASSWORD = process.env.CASE_STUDY_PASSWORD ?? "";
const COOKIE_SECRET =
  process.env.COOKIE_SECRET ?? crypto.randomBytes(32).toString("hex");
const CHAT_MODEL = process.env.CHAT_MODEL ?? "claude-opus-5-5";

fs.mkdirSync(DATA_DIR, { recursive: true });

// ---------------------------------------------------------------- helpers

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

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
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

// --------------------------------------------------------------- guestbook

type GuestArt = { theme: string; seed: number; finish: string };
type GuestEntry = {
  id: string;
  name: string;
  reason: string;
  art: GuestArt;
  date: string;
  note?: string;
  sign?: string;
};

const GUESTBOOK_FILE = path.join(DATA_DIR, "guestbook.json");
const GUESTBOOK_PAGE = 60;
const guestLimit = limiter(5, 10 * 60 * 1000);

function guestbookPayload() {
  const entries = readJson<GuestEntry[]>(GUESTBOOK_FILE, []);
  return { entries: entries.slice(0, GUESTBOOK_PAGE), total: entries.length };
}

// ------------------------------------------------------------------ server

async function startServer() {
  const app = express();
  const server = createServer(app);
  app.set("trust proxy", true);
  app.disable("x-powered-by");
  app.use(express.json({ limit: "64kb" }));
  app.use(express.urlencoded({ extended: false, limit: "16kb" }));

  // Guestbook ------------------------------------------------------------
  app.get("/api/guestbook", (_req, res) => {
    res.set("Cache-Control", "no-store").json(guestbookPayload());
  });

  app.post("/api/guestbook", (req, res) => {
    if (!guestLimit(req)) {
      res.status(429).json({ error: "Easy there. Try again in a few minutes." });
      return;
    }
    const name = clean(req.body?.name, 40);
    if (!name) {
      res.status(400).json({ error: "Add your name first." });
      return;
    }
    const art = req.body?.art ?? {};
    const sign = clean(req.body?.sign, 20000);
    const entry: GuestEntry = {
      id: crypto.randomUUID(),
      name,
      reason: clean(req.body?.reason, 40) || "Just exploring",
      art: {
        theme: clean(art.theme, 24) || "helix",
        seed: Number.isFinite(art.seed) ? Number(art.seed) : 7,
        finish: clean(art.finish, 24) || "mint",
      },
      date: new Date().toISOString(),
    };
    const note = clean(req.body?.note, 280);
    if (note) entry.note = note;
    if (sign && /^[ML0-9.\s-]+$/.test(sign)) entry.sign = sign;
    const entries = readJson<GuestEntry[]>(GUESTBOOK_FILE, []);
    entries.unshift(entry);
    writeJson(GUESTBOOK_FILE, entries);
    res.json(guestbookPayload());
  });

  // Contact ----------------------------------------------------------------
  const contactLimit = limiter(5, 10 * 60 * 1000);
  app.post("/api/contact", (req, res) => {
    if (!contactLimit(req)) {
      res.status(429).json({ error: "Too many messages. Try again soon.", fallback: "mailto" });
      return;
    }
    const msg = {
      name: clean(req.body?.name, 120),
      email: clean(req.body?.email, 200),
      topic: clean(req.body?.topic, 120),
      message: clean(req.body?.message, 5000),
      date: new Date().toISOString(),
    };
    if (!msg.name) return void res.status(400).json({ error: "Add your name.", field: "name" });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(msg.email))
      return void res.status(400).json({ error: "That email doesn’t look right.", field: "email" });
    if (msg.message.length < 2)
      return void res.status(400).json({ error: "Say a little more.", field: "message" });

    // Messages are stored on disk. Set CONTACT_WEBHOOK_URL to also forward
    // each one (Slack/Discord/Zapier/etc. webhook that accepts JSON).
    const file = path.join(DATA_DIR, "contact.jsonl");
    fs.appendFileSync(file, `${JSON.stringify(msg)}\n`);
    const hook = process.env.CONTACT_WEBHOOK_URL;
    if (hook) {
      fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `New portfolio message from ${msg.name} <${msg.email}> (${msg.topic}):\n${msg.message}`, ...msg }),
      }).catch((err) => console.error("contact webhook failed", err));
    }
    res.json({ ok: true });
  });

  // Ask-me-anything chat --------------------------------------------------
  const chatLimit = limiter(40, 60 * 60 * 1000);
  const anthropic = process.env.ANTHROPIC_API_KEY ? new Anthropic() : null;
  const systemPrompt = buildSystemPrompt();

  app.post("/api/chat", async (req, res) => {
    if (!chatLimit(req)) {
      res.status(429).json({ error: "That’s a lot of questions. Try again in a bit." });
      return;
    }
    if (!anthropic) {
      res.status(503).json({ error: `The assistant is offline right now. Email ${CONTACT_EMAIL} instead.` });
      return;
    }
    const raw: unknown = req.body?.messages;
    const messages: Anthropic.MessageParam[] = Array.isArray(raw)
      ? raw
          .filter((m): m is { role: string; content: string } =>
            !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() !== "")
          .slice(-8)
          .map((m) => ({ role: m.role as "user" | "assistant", content: m.content.slice(0, 2000) }))
      : [];
    while (messages.length && messages[0].role !== "user") messages.shift();
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      res.status(400).json({ error: "Ask me something first." });
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    });
    const send = (data: unknown) => res.write(`data: ${JSON.stringify(data)}\n\n`);
    try {
      const stream = anthropic.beta.messages.stream({
        model: CHAT_MODEL,
        max_tokens: 1024,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low" },
        system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
        messages,
      });
      req.on("close", () => stream.abort());
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          send({ text: event.delta.text });
        }
      }
      const final = await stream.finalMessage();
      if (final.stop_reason === "refusal") send({ error: "refusal" });
    } catch (err) {
      if (err instanceof Anthropic.APIError) console.error(`chat API error ${err.status}:`, err.message);
      else console.error("chat failed", err);
      send({ error: "failed" });
    }
    res.write("data: [DONE]\n\n");
    res.end();
  });

  // Voice for the chat blob. The original used a hosted text-to-speech
  // service that returns { audio: base64 mp3, marks: [{ t, w }] }. Without a
  // configured provider the client falls back to silent captions.
  app.post("/api/speak", async (req, res) => {
    const url = process.env.TTS_ENDPOINT;
    if (!url) {
      res.status(501).json({ error: "Voice is not configured." });
      return;
    }
    try {
      const upstream = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json", ...(process.env.TTS_API_KEY ? { authorization: `Bearer ${process.env.TTS_API_KEY}` } : {}) },
        body: JSON.stringify({ text: clean(req.body?.text, 1200) }),
      });
      res.status(upstream.status).type("application/json").send(await upstream.text());
    } catch {
      res.status(502).json({ error: "Voice failed." });
    }
  });

  // Password-gated case studies -------------------------------------------
  const unlockLimit = limiter(10, 10 * 60 * 1000);
  // The gate's script posts `new FormData(form)`, i.e. multipart/form-data;
  // the no-JS fallback posts urlencoded. Parse the former with the platform
  // Request/FormData parser.
  app.post("/work/unlock", express.raw({ type: "multipart/form-data", limit: "16kb" }), async (req, res) => {
    if (Buffer.isBuffer(req.body)) {
      try {
        const form = await new globalThis.Request("http://local/", {
          method: "POST",
          headers: { "content-type": req.get("content-type") ?? "" },
          body: req.body,
        }).formData();
        req.body = { next: form.get("next"), password: form.get("password") };
      } catch {
        req.body = {};
      }
    }
    const wantsJson = (req.get("accept") ?? "").includes("application/json");
    let next = clean(req.body?.next, 200) || "/";
    if (!/^\/work\/[a-z0-9-]+\/?(#[\w-]*)?$/i.test(next)) next = "/";
    const fail = (status: number, error: string) =>
      wantsJson ? res.status(status).json({ error }) : res.redirect(303, `${next.split("#")[0]}?locked=1`);
    if (!unlockLimit(req)) return void fail(429, "Too many tries. Wait a few minutes.");
    const given = clean(req.body?.password, 256);
    if (!CASE_PASSWORD || !given || !safeEqual(given, CASE_PASSWORD)) {
      return void fail(401, "That’s not it. Try again?");
    }
    res.cookie("case_access", sign("granted"), {
      httpOnly: true,
      sameSite: "lax",
      secure: req.secure,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      path: "/",
    });
    if (wantsJson) res.json({ next });
    else res.redirect(303, next);
  });

  // A locked page (site/work/<slug>/index.html with the gate) is swapped for
  // private/work/<slug>/index.html once the visitor holds the access cookie.
  app.get(["/work/:slug", "/work/:slug/"], (req, res, nextFn) => {
    const slug = String(req.params.slug);
    if (!/^[a-z0-9-]+$/i.test(slug)) return nextFn();
    const privateFile = path.join(PRIVATE_DIR, "work", slug, "index.html");
    if (hasAccess(req) && fs.existsSync(privateFile)) {
      res.set("Cache-Control", "private, no-store").sendFile(privateFile);
      return;
    }
    nextFn();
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
    const clean = decodeURIComponent(req.path).replace(/\/+$/, "");
    const file = path.join(SITE_DIR, clean, "index.html");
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
    if (!CASE_PASSWORD) console.log("CASE_STUDY_PASSWORD not set: locked case studies stay locked.");
  });
}

function sign(value: string) {
  const mac = crypto.createHmac("sha256", COOKIE_SECRET).update(value).digest("hex");
  return `${value}.${mac}`;
}

function safeEqual(a: string, b: string) {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function hasAccess(req: Request) {
  const cookie = req.headers.cookie ?? "";
  const match = /(?:^|;\s*)case_access=([^;]+)/.exec(cookie);
  if (!match) return false;
  return safeEqual(decodeURIComponent(match[1]), sign("granted"));
}

/** Builds the chat assistant's knowledge from the site's own page text. */
function buildSystemPrompt() {
  const pages = ["index.html", "about/index.html", "playground/index.html", "work/ikarus-configurator/index.html", "work/ikarus-nest/index.html"];
  const text = pages
    .map((p) => {
      const file = path.join(SITE_DIR, p);
      if (!fs.existsSync(file)) return "";
      const html = fs.readFileSync(file, "utf8");
      const body = html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&#39;|&rsquo;|’/g, "'")
        .replace(/\s+/g, " ")
        .trim();
      return `## Page /${p.replace(/index\.html$/, "")}\n${body.slice(0, 12000)}`;
    })
    .join("\n\n");
  return [
    "You are the friendly assistant on a product designer's portfolio website. Answer visitors' questions about the designer, their work, process, experience and availability, in the first person as the designer's helper.",
    "Use only the portfolio content below. If something is not covered, say you don't know and suggest emailing " + CONTACT_EMAIL + ".",
    "Keep answers short: two to four sentences, plain text, no markdown headings or bullet lists.",
    "",
    text,
  ].join("\n");
}

startServer().catch((err) => {
  console.error(err);
  process.exit(1);
});
