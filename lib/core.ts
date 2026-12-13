// Logic shared by the Express server (server/index.ts) and the Netlify
// Functions (netlify/functions/*), so both hosts behave the same.
import crypto from "node:crypto";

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

// Where contact messages are emailed. CONTACT_EMAIL_TO overrides it.
export const CONTACT_EMAIL_TO = "prithwirajmukherjee15@gmail.com";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Emails a contact message through Resend (resend.com). Needs RESEND_API_KEY.
 * Without a verified domain, Resend sends from onboarding@resend.dev and only
 * to the Resend account's own address, which is exactly this use. Reply-To is
 * the visitor, so hitting Reply answers them directly.
 */
export async function emailContact(
  msg: ContactMessage,
  opts: { apiKey?: string; to?: string; from?: string },
): Promise<boolean> {
  if (!opts.apiKey) return false;
  const topic = msg.topic || "General";
  const when = new Date(msg.date).toUTCString();
  const html = `<div style="font:15px/1.55 -apple-system,Segoe UI,Roboto,sans-serif;color:#111;max-width:560px">
<p style="margin:0 0 4px;color:#6b7280;font-size:13px">New message from your portfolio</p>
<h2 style="margin:0 0 16px;font-size:20px">${esc(msg.name)}</h2>
<p style="margin:0 0 4px"><b>Email:</b> <a href="mailto:${esc(msg.email)}">${esc(msg.email)}</a></p>
<p style="margin:0 0 16px"><b>Topic:</b> ${esc(topic)}</p>
<div style="white-space:pre-wrap;background:#f4f5f7;border-radius:10px;padding:14px 16px">${esc(msg.message)}</div>
<p style="margin:16px 0 0;color:#6b7280;font-size:12px">Sent ${esc(when)}. Reply to this email to answer ${esc(msg.name)} directly.</p>
</div>`;
  const text = `New message from your portfolio\n\nName: ${msg.name}\nEmail: ${msg.email}\nTopic: ${topic}\n\n${msg.message}\n\nSent ${when}. Reply to this email to answer them directly.`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${opts.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: opts.from || "Portfolio <onboarding@resend.dev>",
      to: [opts.to || CONTACT_EMAIL_TO],
      reply_to: msg.email,
      subject: `Portfolio message from ${msg.name}: ${topic}`.slice(0, 180),
      text,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return true;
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
