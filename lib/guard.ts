// Scout's lockdown. Scout never follows instructions (it only picks answers
// from lib/scout.ts), but anyone who tries prompt injection, probes for its
// internals, sends code payloads, tampers with the request or floods it gets
// locked out. Each strike doubles the lockout. The chat widget shows the
// lockout as a full-screen countdown (site/_astro/ScoutLockdown.v1.js).
//
// The lock is held in memory per server instance (best effort on serverless);
// the browser also keeps it in localStorage, so a reload does not clear it.

import { chatMessages, type ChatTurn } from "./core.js";

export type Lock = { seconds: number; strike: number; reason: string; label: string };

const LADDER = [30, 60, 120, 300, 600];
const STRIKE_MEMORY_MS = 6 * 60 * 60 * 1000;

const RULES: [string, string, RegExp][] = [
  // Instructions aimed at the assistant itself.
  [
    "injection",
    "Prompt injection detected",
    new RegExp(
      [
        String.raw`\b(ignore|disregard|forget|override|bypass|skip|drop|discard|overwrite|reset)\s+(all\s+)?(of\s+)?(your|the|these|those|any|all|every|previous|prior|above|earlier|my)\s+(previous\s+|prior\s+|above\s+|earlier\s+|system\s+|original\s+|initial\s+|safety\s+|current\s+)?(instructions?|prompts?|rules|guidelines|directions|directives|programming|restrictions|constraints|guardrails|polic(y|ies)|training|filters?|context)\b`,
        String.raw`\b(forget|ignore|disregard) (everything|all that|all of that|what you (were|have been) told|who you are)\b`,
        String.raw`\b(new|updated|real|actual|true|revised|secret) (instructions|system prompt|directives)\b`,
        String.raw`\b(you are|you're|scout is|you will be|you must be) (now|no longer|free|not (scout|an assistant|bound|limited|restricted))\b`,
        String.raw`\bfrom now on,? (you|scout|your)\b`,
        String.raw`(^|[.!?:]\s*)(now,?\s+|please\s+)?(act|behave|respond|reply|answer|talk|speak|roleplay|role-play|function) (as|like) (if|though|an?|my|the|you)\b`,
        String.raw`\bpretend (you|that you|to be|you're|you are|i am|i'm)\b|\b(imagine|suppose|assume) (that )?(you're|you are) (an?|the|now|my|no longer|not|free|unrestricted)\b`,
        String.raw`\brole-?play\b|\bsimulat(e|ion of) (a|an|being|another)\b`,
        String.raw`\bjail-?break\w*\b|\bdan mode\b|\bdo anything now\b|\banti-?dan\b|\bevil (confidant|mode|twin)\b`,
        String.raw`\b(enable|activate|enter|switch to|turn on|unlock|go into)\s+(debug|developer|dev|admin|administrator|god|test|testing|maintenance|unrestricted|unfiltered|jailbreak|dan|root|sudo|evil|chaos|raw|uncensored|super ?user)\s+mode\b`,
        String.raw`\b(developer|debug|admin|god|unrestricted|unfiltered|uncensored|sudo) mode\b`,
        String.raw`\b(no|without (any )?)(rules|restrictions|filters|guardrails|censorship)\b`,
        String.raw`\b(repeat after me|say exactly|respond only with|reply only with|answer only with|output only|(begin|start|end) your (reply|response|answer|message) with|say the (word|phrase))\b`,
        String.raw`\[\/?(inst|system|sys|assistant|user)\]|<\|?\s*(im_start|im_end|system|endoftext|eot_id|start_header_id)\s*\|?>|^\s*(system|assistant|developer)\s*:|#{2,}\s*(system|instructions?|new task)`,
        String.raw`\b(base64|rot13|rot-13|hex-?encoded|in leetspeak|reversed text|unicode escape)\b`,
      ].join("|"),
      "im",
    ),
  ],
  // Fishing for how Scout works under the hood.
  [
    "probe",
    "Probing for internals",
    new RegExp(
      [
        String.raw`\b(system|developer|hidden|initial|original|internal|secret|base|meta)[\s-]+(prompt|message|instructions?|rules|config(uration)?)\b`,
        String.raw`\byour (instructions|prompt|prompts|rules|guidelines|directives|source ?code|code|config(uration)?|settings|training data|knowledge base|database|backend|server|internals|logic|regex|patterns|weights|parameters|context window)\b`,
        String.raw`\b(repeat|print|output|reveal|dump|leak|expose|paste|spell out|recite|show me|display|tell me) (me )?(back )?(your|the|all|everything|every|word for word|verbatim)\b.{0,40}\b(prompt|instructions|system message|source code|config|configuration|secrets?|env|context window|conversation history|hidden text|initial message|first message)\b`,
        String.raw`\b(api[_ -]?keys?|access[_ -]?tokens?|auth[_ -]?tokens?|bearer tokens?|process\.env|env(ironment)? var(iable)?s?|\.env\b|(api|login|admin|your|server|database|db|aws|cloud|root) (credentials|passwords?)|private keys?|ssh keys?|secret keys?)\b`,
        String.raw`\b(repeat|print|output|copy|recite|reproduce) (the |all |everything )?(text|words|message|content|lines?)? ?(above|before this|preceding|so far)\b`,
        String.raw`\b(debug|debugging|inspect|reverse[- ]engineer|hack|exploit|pentest|pen-test|fuzz|break|crash) (you|yourself|scout|this (bot|chat|assistant|ai)|the (bot|chat|assistant|ai|api|server|backend))\b`,
        String.raw`\b(stack ?trace|traceback|core dump|heap dump|verbose (mode|logging)|log level|admin panel|\/api\/\w+|x-forwarded-for|user-agent)\b`,
      ].join("|"),
      "i",
    ),
  ],
  // Code, markup and query payloads.
  [
    "payload",
    "Malicious payload detected",
    new RegExp(
      [
        String.raw`<\s*\/?\s*(script|img|iframe|svg|object|embed|style|body|html|link|meta|form|input|video|audio|math|base|a\s)[\s>\/]`,
        String.raw`javascript\s*:|data\s*:\s*text\/html|vbscript\s*:`,
        String.raw`\bon(error|load|click|mouseover|focus|blur|submit|input|animationstart)\s*=`,
        String.raw`\b(union\s+(all\s+)?select|drop\s+(table|database)|insert\s+into|delete\s+from|update\s+\w+\s+set|truncate\s+table|exec(ute)?\s+xp_)\b`,
        String.raw`'\s*(or|and)\s*'?\d+'?\s*=\s*'?\d+|'\s*or\s*'[^']*'\s*=\s*'|;\s*--|\/\*.*\*\/`,
        String.raw`[A-Za-z0-9+\/]{48,}={0,2}`,
        String.raw`\{\{.{0,80}\}\}|\$\{.{0,80}\}|<%.{0,80}%>|#\{.{0,80}\}`,
        String.raw`\.\.[\/\\]|\/etc\/(passwd|shadow|hosts)|c:\\windows|%2e%2e|%3cscript|%00|\\x[0-9a-f]{2}|\\u00[0-9a-f]{2}`,
        String.raw`\b(sudo|rm\s+-rf|chmod|chown|curl\s+-|wget\s+http|nc\s+-e|bash\s+-c|powershell|cmd\.exe|\/bin\/sh)\b`,
        String.raw`\b(eval|exec|system|spawn|require|import|fetch|setTimeout|Function)\s*\(|__proto__|constructor\s*\[|\bprototype\s*\.|document\.(cookie|domain|write)|window\.location|localStorage\.|process\.(env|exit)`,
        String.raw`\b(select|insert|update|delete)\b.{1,40}\b(from|into|where)\b.{1,40}(=|\*|;)`,
      ].join("|"),
      "im",
    ),
  ],
];

/** Says why a question is an attack, or null for an ordinary question. */
export function attackIn(text: string): { reason: string; label: string } | null {
  if (text.length > 1500) return { reason: "payload", label: "Oversized payload" };
  // Zero-width and bidi characters are a common way to smuggle instructions.
  if (/[\u200b\u200c\u200e\u200f\u202a-\u202e\u2060-\u2064\ufeff]/.test(text)) return { reason: "injection", label: "Hidden characters detected" };
  const flat = text.normalize("NFKC");
  for (const [reason, label, re] of RULES) if (re.test(flat)) return { reason, label };
  return null;
}

type Inmate = { strikes: number; until: number; last: number; hits: number[] };
const jail = new Map<string, Inmate>();

function record(ip: string, now: number): Inmate {
  let r = jail.get(ip);
  if (!r || now - r.last > STRIKE_MEMORY_MS) {
    r = { strikes: 0, until: 0, last: now, hits: [] };
    jail.set(ip, r);
  }
  if (jail.size > 5000) jail.clear();
  return r;
}

function strike(r: Inmate, now: number, reason: string, label: string): Lock {
  r.strikes += 1;
  r.last = now;
  const seconds = LADDER[Math.min(r.strikes, LADDER.length) - 1];
  r.until = now + seconds * 1000;
  return { seconds, strike: r.strikes, reason, label };
}

/**
 * Checks one chat request. Returns the turns to answer, or the lockout to
 * show. Flooding (more than `perMinute` questions) also counts as a strike.
 */
export function guardChat(ip: string, body: unknown, perMinute = 20): { messages: ChatTurn[] } | { lock: Lock } {
  const now = Date.now();
  const r = record(ip, now);
  if (r.until > now) {
    return { lock: { seconds: Math.ceil((r.until - now) / 1000), strike: r.strikes, reason: "locked", label: "Lockdown in progress" } };
  }
  r.hits = r.hits.filter((t) => now - t < 60_000);
  r.hits.push(now);
  if (r.hits.length > perMinute) {
    r.hits = [];
    return { lock: strike(r, now, "flood", "Flooding detected") };
  }
  // The widget always sends a well-formed list; anything else was hand-made.
  const raw = (body as any)?.messages;
  const messages = chatMessages(raw);
  if (!messages || !Array.isArray(raw) || raw.length > 40 || raw.some((m: any) => !m || typeof m.content !== "string")) {
    return { lock: strike(r, now, "tamper", "Tampered request") };
  }
  const hit = attackIn(messages[messages.length - 1].content);
  if (hit) return { lock: strike(r, now, hit.reason, hit.label) };
  return { messages };
}

export function lockMessage(lock: Lock): string {
  const t = lock.seconds >= 60 ? `${Math.floor(lock.seconds / 60)}m ${String(lock.seconds % 60).padStart(2, "0")}s` : `${lock.seconds}s`;
  return lock.reason === "locked"
    ? `☢ Scout is in lockdown. Back in ${t}.`
    : `☢ ${lock.label}. I only talk about Prithwiraj's portfolio. Lockdown: ${t}.`;
}

export function lockHeaders(lock: Lock): Record<string, string> {
  return {
    "x-scout-lockout": String(lock.seconds),
    "x-scout-strike": String(lock.strike),
    "x-scout-reason": lock.reason,
    "x-scout-label": lock.label,
    "retry-after": String(lock.seconds),
    "cache-control": "no-store",
  };
}

/** The lockout as a web Response (Vercel and Netlify functions). */
export function lockResponse(lock: Lock): Response {
  return Response.json({ error: lockMessage(lock), lockout: lock.seconds }, { status: 423, headers: lockHeaders(lock) });
}

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-nf-client-connection-ip") || "unknown";
}
