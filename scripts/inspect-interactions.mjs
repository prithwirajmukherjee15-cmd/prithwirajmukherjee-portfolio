// Interaction audit: finds every element the reference site wires up
// (DevTools event listeners, plus anything with a pointer cursor), then
// hovers and clicks each one on the reference and on the clone, recording
// what changes, and reports where the two behave differently.
//
//   node scripts/inspect-interactions.mjs <referenceUrl> <cloneUrl> <outDir>
//
// Non-GET requests to the reference are aborted, so nothing is posted to it.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const [refBase, cloneBase, outDir] = process.argv.slice(2);
if (!refBase || !cloneBase || !outDir) {
  console.error("usage: inspect-interactions.mjs <referenceUrl> <cloneUrl> <outDir>");
  process.exit(2);
}
const pages = (process.env.PAGES ?? "/,/about/,/playground/,/work/ikarus-configurator/,/work/ikarus-nest/,/work/tbs/,/work/tbs-dashboard/,/play/knight/,/play/pen-fight/").split(",");
fs.mkdirSync(outDir, { recursive: true });

const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: "localhost,127.0.0.1" } : undefined;
const browser = await chromium.launch({ proxy });

/** Runs in the page: a stable CSS path for an element. */
const PATH_FN = `(el) => {
  const parts = [];
  while (el && el.nodeType === 1 && el !== document.documentElement) {
    let i = 1, s = el;
    while ((s = s.previousElementSibling)) if (s.tagName === el.tagName) i++;
    parts.unshift(el.tagName.toLowerCase() + ':nth-of-type(' + i + ')');
    el = el.parentElement;
  }
  return 'html > ' + parts.join(' > ');
}`;

/** Runs in the page: a summary of observable state. */
const STATE_FN = `() => {
  const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.01; };
  return {
    url: (location.pathname.replace(/[/]+$/, '') || '/') + location.hash,
    dialogs: [...document.querySelectorAll('dialog[open]')].map((d) => d.className.split(' ')[0] || d.id || 'dialog'),
    htmlClass: document.documentElement.className.replace(/\\s+/g, ' ').trim(),
    bodyClass: document.body.className.replace(/\\s+/g, ' ').trim(),
    audioPlaying: [...document.querySelectorAll('audio,video')].filter((m) => !m.paused && m.tagName === 'AUDIO').length,
    expanded: [...document.querySelectorAll('[aria-expanded="true"],[aria-pressed="true"],[aria-selected="true"]')].length,
    visiblePanels: [...document.querySelectorAll('[role=dialog],[popover],[data-panel],[hidden]')].filter(vis).length,
    scrollY: Math.round(scrollY / 50) * 50,
  };
}`;

async function newPage(context, isRef) {
  const page = await context.newPage();
  await page.addInitScript(() => {
    try { sessionStorage.setItem("booted", "1"); } catch {}
  });
  if (isRef) {
    await page.route("**/*", (route) => {
      const req = route.request();
      if (req.method() !== "GET" && new URL(req.url()).origin === new URL(refBase).origin) return route.abort();
      return route.continue();
    });
  }
  return page;
}

async function listenerTargets(page) {
  const cdp = await page.context().newCDPSession(page);
  const { result } = await cdp.send("Runtime.evaluate", { expression: "[...document.querySelectorAll('body *')]", objectGroup: "audit" });
  const { result: props } = await cdp.send("Runtime.getProperties", { objectId: result.objectId, ownProperties: true });
  const found = new Set();
  for (const p of props) {
    if (!/^\d+$/.test(p.name) || !p.value?.objectId) continue;
    const { listeners } = await cdp.send("DOMDebugger.getEventListeners", { objectId: p.value.objectId });
    if (listeners.some((l) => /^(click|pointerdown|pointerup|mousedown|mouseenter|pointerenter|mouseover|touchstart|keydown|input|change|submit)$/.test(l.type))) {
      const { result: r } = await cdp.send("Runtime.callFunctionOn", { functionDeclaration: PATH_FN, objectId: p.value.objectId, returnByValue: true });
      found.add(r.value);
    }
  }
  await cdp.send("Runtime.releaseObjectGroup", { objectGroup: "audit" });
  await cdp.detach();
  return found;
}

async function discover(page) {
  const viaListeners = await listenerTargets(page);
  const viaCursor = await page.evaluate(`(() => {
    const toPath = ${PATH_FN};
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || cs.visibility === 'hidden' || cs.display === 'none') continue;
      const interactive = el.matches('a[href],button,summary,label,input,select,textarea,[role=button],[tabindex]:not([tabindex="-1"])') || cs.cursor === 'pointer';
      if (!interactive) continue;
      // keep the outermost pointer element, skip its pointer children
      if (cs.cursor === 'pointer' && el.parentElement && getComputedStyle(el.parentElement).cursor === 'pointer' && !el.matches('a,button,input,label,summary')) continue;
      out.push(toPath(el));
    }
    return out;
  })()`);
  const all = new Set([...viaListeners, ...viaCursor].filter((p) => p && p !== 'html > ' && !p.endsWith('> ')));
  const details = await page.evaluate(
    (paths) =>
      paths.map((p) => {
        let el = null;
        try { el = document.querySelector(p); } catch {}
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          path: p,
          tag: el.tagName.toLowerCase(),
          label: (el.getAttribute("aria-label") || el.textContent || el.getAttribute("placeholder") || el.className || "").toString().trim().replace(/\s+/g, " ").slice(0, 60),
          href: el.getAttribute("href"),
          type: el.getAttribute("type"),
          size: Math.round(r.width) * Math.round(r.height),
        };
      }).filter(Boolean),
    [...all],
  );
  return details.filter((d) => d.size > 0 && !/^(html|body|main)$/.test(d.tag));
}

async function exercise(page, base, route, target) {
  const result = { exists: false };
  const loc = page.locator(target.path);
  if (!(await loc.count().catch(() => 0))) return result;
  result.exists = true;
  try {
    await loc.scrollIntoViewIfNeeded({ timeout: 2000 });
  } catch {}
  // Park the pointer away from the target so the hover starts fresh.
  await page.mouse.move(1, 1);
  await page.waitForTimeout(350);
  const before = await page.evaluate(`(${STATE_FN})()`);
  const box = await loc.boundingBox({ timeout: 3000 }).catch(() => null);
  if (!box) return { ...result, hidden: true };
  const clip = { x: Math.max(0, box.x - 12), y: Math.max(0, box.y - 12), width: Math.min(box.width + 24, 1440), height: Math.min(box.height + 24, 900) };
  const shotBefore = await page.screenshot({ clip }).catch(() => null);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(450);
  const shotHover = await page.screenshot({ clip }).catch(() => null);
  result.hoverChanges = !!(shotBefore && shotHover && !shotBefore.equals(shotHover));
  const external = target.href && /^(mailto:|tel:|https?:)/.test(target.href) && !target.href.startsWith(base);
  if (external) {
    result.click = `external link ${target.href}`;
  } else {
    await loc.click({ timeout: 2000, force: true, noWaitAfter: true }).catch((e) => (result.clickError = String(e.message).split("\n")[0]));
    await page.waitForTimeout(900);
    await page.waitForLoadState("load", { timeout: 5000 }).catch(() => {});
    const after = await page.evaluate(`(${STATE_FN})()`).catch(() => null);
    result.changes = {};
    if (after) for (const k of Object.keys(before)) if (JSON.stringify(before[k]) !== JSON.stringify(after[k])) result.changes[k] = [before[k], after[k]];
    result.afterShot = await page.screenshot().catch(() => null);
  }
  // restore
  await page.keyboard.press("Escape").catch(() => {});
  await page.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close())).catch(() => {});
  await page.evaluate(() => document.querySelectorAll("audio").forEach((a) => a.pause())).catch(() => {});
  // A click may start a navigation that lands after the check above, so
  // settle first, then always return to the route if we left it.
  await page.waitForTimeout(300);
  await page.waitForLoadState("load", { timeout: 5000 }).catch(() => {});
  const norm = (p) => p.replace(/\/+$/, "") || "/";
  if (norm(new URL(page.url()).pathname) !== norm(new URL(route, base).pathname)) {
    await page.goto(new URL(route, base).href, { waitUntil: "load" }).catch(() => {});
    await page.waitForTimeout(800);
  }
  return result;
}

const report = [];
for (const route of pages) {
  const refCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const cloneCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const ref = await newPage(refCtx, true);
  const clone = await newPage(cloneCtx, false);
  await ref.goto(new URL(route, refBase).href, { waitUntil: "load" });
  await clone.goto(new URL(route, cloneBase).href, { waitUntil: "load" });
  await Promise.all([ref.waitForTimeout(1500), clone.waitForTimeout(1500)]);
  const targets = await discover(ref);
  console.log(`${route}: ${targets.length} interactive elements`);
  for (const t of targets) {
    const [a, b] = [await exercise(ref, refBase, route, t), await exercise(clone, cloneBase, route, t)];
    const row = { route, ...t, reference: { ...a, afterShot: undefined }, clone: { ...b, afterShot: undefined } };
    const issues = [];
    if (a.exists && !b.exists) issues.push("missing in clone");
    if (a.hoverChanges !== b.hoverChanges && a.exists && b.exists && !a.hidden && !b.hidden) issues.push(`hover ${a.hoverChanges ? "animates" : "static"} on reference, ${b.hoverChanges ? "animates" : "static"} on clone`);
    const keys = new Set([...Object.keys(a.changes ?? {}), ...Object.keys(b.changes ?? {})]);
    for (const k of keys) {
      const ra = JSON.stringify(a.changes?.[k]?.[1] ?? null), rb = JSON.stringify(b.changes?.[k]?.[1] ?? null);
      if (ra !== rb && k !== "scrollY") issues.push(`click → ${k}: reference ${ra}, clone ${rb}`);
    }
    row.issues = issues;
    report.push(row);
    if (issues.length && a.afterShot && b.afterShot) {
      const id = `${route.replaceAll("/", "_")}-${report.length}`;
      fs.writeFileSync(path.join(outDir, `${id}-reference.png`), a.afterShot);
      fs.writeFileSync(path.join(outDir, `${id}-clone.png`), b.afterShot);
      row.shots = id;
    }
    console.log(`${issues.length ? "x" : "."} ${route} ${t.tag} ${t.label.slice(0, 40)}`);
  }
  await refCtx.close();
  await cloneCtx.close();
}
await browser.close();

fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
const flagged = report.filter((r) => r.issues.length);
const md = [
  `# Interaction audit`,
  ``,
  `Reference: ${refBase}  `,
  `Clone: ${cloneBase}`,
  ``,
  `${report.length} interactive elements exercised across ${pages.length} pages; ${report.filter((r) => r.reference.hoverChanges).length} have hover effects; ${flagged.length} behaved differently.`,
  ``,
  `| Page | Element | Hover | Click result (reference) | Issues |`,
  `| --- | --- | --- | --- | --- |`,
  ...report.map(
    (r) =>
      `| ${r.route} | \`${r.tag}\` ${r.label.replace(/\|/g, "/")} | ${r.reference.hoverChanges ? "animates" : "–"} | ${(r.reference.click ?? Object.entries(r.reference.changes ?? {}).map(([k, v]) => `${k}→${JSON.stringify(v[1])}`).join("; ")) || "–"} | ${r.issues.join("; ").replace(/\|/g, "/") || "match"} |`,
  ),
].join("\n");
fs.writeFileSync(path.join(outDir, "report.md"), md);
console.log(`${report.length} elements, ${flagged.length} differences. Report: ${path.join(outDir, "report.md")}`);
