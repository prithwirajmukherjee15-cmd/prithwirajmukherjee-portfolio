// Logic shared by the Express server (server/index.ts) and the Netlify
// Functions (netlify/functions/*), so both hosts behave the same.
import Anthropic from "@anthropic-ai/sdk";
import crypto from "node:crypto";

export const DEFAULT_CONTACT_EMAIL = "designs.bhupesh@gmail.com";
export const DEFAULT_CHAT_MODEL = "claude-opus-5-5";
export const GUESTBOOK_PAGE = 60;

export function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

// ------------------------------------------------------------------ guestbook

export type GuestArt = { theme: string; seed: number; finish: string };
export type GuestEntry = {
  id: string;
  name: string;
  reason: string;
  art: GuestArt;
  date: string;
  note?: string;
  sign?: string;
};

/** Validates a guestbook POST body. Returns the entry or an error message. */
export function makeGuestEntry(body: any): GuestEntry | { error: string } {
  const name = clean(body?.name, 40);
  if (!name) return { error: "Add your name first." };
  const art = body?.art ?? {};
  const entry: GuestEntry = {
    id: crypto.randomUUID(),
    name,
    reason: clean(body?.reason, 40) || "Just exploring",
    art: {
      theme: clean(art.theme, 24) || "helix",
      seed: Number.isFinite(art.seed) ? Number(art.seed) : 7,
      finish: clean(art.finish, 24) || "mint",
    },
    date: new Date().toISOString(),
  };
  const note = clean(body?.note, 280);
  if (note) entry.note = note;
  const sign = clean(body?.sign, 20000);
  if (sign && /^[ML0-9.\s-]+$/.test(sign)) entry.sign = sign;
  return entry;
}

// -------------------------------------------------------------------- contact

export type ContactMessage = { name: string; email: string; topic: string; message: string; date: string };

export function makeContactMessage(
  body: any,
): ContactMessage | { error: string; field: "name" | "email" | "message" } {
  const msg = {
    name: clean(body?.name, 120),
    email: clean(body?.email, 200),
    topic: clean(body?.topic, 120),
    message: clean(body?.message, 5000),
    date: new Date().toISOString(),
  };
  if (!msg.name) return { error: "Add your name.", field: "name" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(msg.email))
    return { error: "That email doesn’t look right.", field: "email" };
  if (msg.message.length < 2) return { error: "Say a little more.", field: "message" };
  return msg;
}

export async function forwardContact(msg: ContactMessage, hook: string | undefined) {
  if (!hook) return;
  await fetch(hook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: `New portfolio message from ${msg.name} <${msg.email}> (${msg.topic}):\n${msg.message}`,
      ...msg,
    }),
  });
}

// ----------------------------------------------------------------------- chat

export type ChatTurn = { role: "user" | "assistant"; content: string };

/**
 * Streams the reply as the `data: {"text": …}` events the chat blob reads,
 * then `{"error": …}` on failure or refusal. The caller adds `[DONE]`.
 */
export async function* chatEvents(
  client: Anthropic,
  model: string,
  system: string,
  messages: ChatTurn[],
  signal?: AbortSignal,
): AsyncGenerator<{ text: string } | { error: string }> {
  try {
    const stream = client.beta.messages.stream(
      {
        model,
        max_tokens: 1024,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low" },
        system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
        messages,
      },
      { signal },
    );
    for await (const event of stream) {
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
        yield { text: event.delta.text };
      }
    }
    const final = await stream.finalMessage();
    if (final.stop_reason === "refusal") yield { error: "refusal" };
  } catch (err) {
    if (err instanceof Anthropic.APIUserAbortError) return;
    if (err instanceof Anthropic.APIError) console.error(`chat API error ${err.status}:`, err.message);
    else console.error("chat failed", err);
    yield { error: "failed" };
  }
}

/** Keeps the last 8 well-formed turns, starting and ending with the user. */
export function chatMessages(raw: unknown): ChatTurn[] | null {
  if (!Array.isArray(raw)) return null;
  const messages = raw
    .filter(
      (m): m is ChatTurn =>
        !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() !== "",
    )
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;
  return messages;
}

export function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;|’/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export const CONTEXT_PAGES = ["/", "/about/", "/playground/", "/work/ikarus-configurator/", "/work/ikarus-nest/"];

/** Builds the chat assistant's instructions from the site's own page text. */
export function systemPrompt(pages: { path: string; html: string }[], contactEmail: string): string {
  const text = pages
    .map(({ path, html }) => `## Page ${path}\n${htmlToText(html).slice(0, 12000)}`)
    .join("\n\n");
  return [
    "You are the friendly assistant on a product designer's portfolio website. Answer visitors' questions about the designer, their work, process, experience and availability, in the first person as the designer's helper.",
    `Use only the portfolio content below. If something is not covered, say you don't know and suggest emailing ${contactEmail}.`,
    "Keep answers short: two to four sentences, plain text, no markdown headings or bullet lists.",
    "",
    text,
  ].join("\n");
}

// ------------------------------------------------------------ password gate

export function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function signAccess(secret: string): string {
  const mac = crypto.createHmac("sha256", secret).update("granted").digest("hex");
  return `granted.${mac}`;
}

export function hasAccess(cookieHeader: string | null | undefined, secret: string): boolean {
  const match = /(?:^|;\s*)case_access=([^;]+)/.exec(cookieHeader ?? "");
  return !!match && safeEqual(decodeURIComponent(match[1]), signAccess(secret));
}

/** Only allow redirects back to a case-study page. */
export function safeNext(value: unknown): string {
  const next = clean(value, 200);
  return /^\/work\/[a-z0-9-]+\/?(#[\w-]*)?$/i.test(next) ? next : "/";
}

export const ACCESS_MAX_AGE_S = 30 * 24 * 60 * 60;

export const LOCKED_SLUGS = ["tbs", "tbs-dashboard"];

/** Where the original sends a visitor without access: /work/unlock?next=<path>. */
export function unlockUrl(pathname: string): string {
  return `/work/unlock?next=${encodeURIComponent(pathname)}`;
}

/**
 * GET /work/unlock?next=… shows the lock screen of the study named in
 * `next` (tbs by default), with `next` carried in the form.
 */
export function unlockTarget(search: string): { slug: string; next: string } {
  const raw = new URLSearchParams(search).get("next");
  const next = raw ? safeNext(raw) : "/work/tbs";
  const slug = next.split("/")[2]?.split("#")[0] ?? "";
  return LOCKED_SLUGS.includes(slug) ? { slug, next } : { slug: "tbs", next: "/work/tbs" };
}

export function withNext(lockHtml: string, next: string): string {
  return lockHtml.replace(/(<input type="hidden" name="next" value=")[^"]*"/, `$1${next.replace(/[&"<>]/g, "")}"`);
}
