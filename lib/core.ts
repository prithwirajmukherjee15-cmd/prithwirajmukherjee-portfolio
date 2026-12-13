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
