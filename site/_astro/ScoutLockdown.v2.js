// Scout lockdown: when the chat server answers 423 (prompt injection,
// probing, code payloads, tampering or flooding), the whole screen goes into
// a "nuclear" countdown and Scout stays locked until it reaches zero. The lock
// survives reloads (localStorage) and each strike lasts longer than the last.
(() => {
  if (window.__scoutLockdown) return;
  window.__scoutLockdown = true;

  const KEY = "scout.lockdown";
  const LADDER = [30, 60, 120, 300, 600];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const load = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "null") || { until: 0, strikes: 0, at: 0 };
    } catch {
      return { until: 0, strikes: 0, at: 0 };
    }
  };
  const save = (s) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  };
  const left = () => Math.max(0, load().until - Date.now());

  const fmt = (ms, tenths) => {
    const s = ms / 1000;
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    const t = Math.floor((s * 10) % 10);
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}${tenths ? "." + t : ""}`;
  };

  // ── Intercept the widget's requests ──────────────────────────────────────
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    let path = "";
    try {
      path = new URL(typeof input === "string" ? input : input.url, location.href).pathname;
    } catch {}
    if (path !== "/api/chat") return realFetch(input, init);

    const ms = left();
    if (ms > 0) {
      show({ blast: false });
      return new Response(JSON.stringify({ error: `☢ Scout is in lockdown. Back in ${fmt(ms)}.` }), {
        status: 423,
        headers: { "content-type": "application/json" },
      });
    }
    const res = await realFetch(input, init);
    if (res.status === 423) {
      const server = Number(res.headers.get("x-scout-lockout")) || 30;
      const reason = res.headers.get("x-scout-reason") || "injection";
      const label = res.headers.get("x-scout-label") || "Prompt injection detected";
      const s = load();
      // Forget old strikes after six hours of good behaviour.
      if (Date.now() - s.at > 6 * 3600e3) s.strikes = 0;
      let seconds = server;
      if (reason !== "locked") {
        s.strikes += 1;
        seconds = Math.max(server, LADDER[Math.min(s.strikes, LADDER.length) - 1]);
      }
      s.until = Math.max(s.until, Date.now() + seconds * 1000);
      s.at = Date.now();
      s.total = seconds * 1000;
      s.label = reason === "locked" ? s.label || "Lockdown in progress" : label;
      save(s);
      show({ blast: reason !== "locked" });
      // The nuclear timeout wipes the conversation.
      wipe();
    }
    return res;
  };

  // Clears Scout's conversation (the widget listens for this event). Runs
  // after the widget has finished handling the refused request.
  const wipe = () => setTimeout(() => document.dispatchEvent(new CustomEvent("scout:wipe")), 60);

  // ── The on-screen effect ─────────────────────────────────────────────────
  const CSS = `
#scout-nuke{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;overflow:hidden;
  font-family:var(--font-ui,"Rethink Sans",system-ui,sans-serif);color:#ffe9d6;cursor:not-allowed;
  background:radial-gradient(120% 90% at 50% 42%,#4a0b06 0%,#1c0403 48%,#070101 100%);animation:nk-in .35s ease-out both}
#scout-nuke *{box-sizing:border-box}
#scout-nuke .nk-scan{position:absolute;inset:0;pointer-events:none;opacity:.35;mix-blend-mode:overlay;
  background:repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 1px,transparent 1px 3px)}
#scout-nuke .nk-siren{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 160px 40px rgba(255,30,0,.55);
  animation:nk-siren 1.1s ease-in-out infinite}
#scout-nuke canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#scout-nuke .nk-tape{position:absolute;left:-10%;right:-10%;height:34px;display:flex;align-items:center;justify-content:center;
  background:repeating-linear-gradient(-45deg,#ffcc00 0 22px,#141008 22px 44px);background-size:62px 62px;
  animation:nk-tape 1.6s linear infinite;box-shadow:0 0 30px rgba(255,180,0,.35)}
#scout-nuke .nk-tape span{background:#141008;color:#ffcc00;font:800 12px/1 var(--font-mono,ui-monospace,Menlo,monospace);
  letter-spacing:.32em;padding:7px 14px;white-space:nowrap}
#scout-nuke .nk-tape--top{top:22px;transform:rotate(-2deg)}
#scout-nuke .nk-tape--bot{bottom:22px;transform:rotate(1.5deg);animation-direction:reverse}
#scout-nuke .nk-core{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding:24px;max-width:640px}
#scout-nuke .nk-sym{position:relative;width:min(210px,42vw);aspect-ratio:1}
#scout-nuke .nk-sym svg{position:absolute;inset:0;width:100%;height:100%}
#scout-nuke .nk-tre{animation:nk-spin 9s linear infinite;filter:drop-shadow(0 0 22px rgba(255,190,0,.55))}
#scout-nuke .nk-ring circle{transition:stroke .4s}
#scout-nuke .nk-kicker{font:700 12px/1 var(--font-mono,ui-monospace,Menlo,monospace);letter-spacing:.35em;color:#ff8a65;text-transform:uppercase}
#scout-nuke .nk-title{margin:0;font:800 clamp(26px,5.2vw,46px)/1.02 var(--font-display,"Rethink Sans",system-ui,sans-serif);
  letter-spacing:-.01em;text-transform:uppercase;color:#fff4e8;text-shadow:2px 0 #ff2a00,-2px 0 #00e5ff;animation:nk-glitch 2.4s steps(1) infinite}
#scout-nuke .nk-count{font:700 clamp(54px,12vw,104px)/1 var(--font-mono,ui-monospace,Menlo,monospace);font-variant-numeric:tabular-nums;
  color:#ffcc00;text-shadow:0 0 28px rgba(255,170,0,.75),0 0 2px #fff;letter-spacing:.02em}
#scout-nuke .nk-count small{display:block;font-size:12px;letter-spacing:.4em;color:#ff8a65;margin-bottom:8px;text-shadow:none}
#scout-nuke .nk-copy{margin:0;font-size:16px;line-height:1.5;color:#ffd9c7;max-width:44ch}
#scout-nuke .nk-meta{font:600 12px/1.4 var(--font-mono,ui-monospace,Menlo,monospace);letter-spacing:.12em;color:#c98b7a;text-transform:uppercase}
#scout-nuke .nk-meta b{color:#ffcc00;font-weight:700}
#scout-nuke .nk-flash{position:absolute;inset:0;background:#fff;pointer-events:none;animation:nk-flash .9s ease-out both}
#scout-nuke .nk-wave{position:absolute;left:50%;top:44%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;pointer-events:none;
  border:6px solid rgba(255,170,40,.9);box-shadow:0 0 40px 10px rgba(255,90,0,.6),inset 0 0 40px rgba(255,200,80,.5);animation:nk-wave 1.4s cubic-bezier(.15,.7,.3,1) both}
#scout-nuke .nk-wave:nth-of-type(2){animation-delay:.18s;border-color:rgba(255,90,30,.8)}
#scout-nuke .nk-wave:nth-of-type(3){animation-delay:.36s;border-color:rgba(255,40,0,.6)}
#scout-nuke.is-clear{background:radial-gradient(120% 90% at 50% 42%,#0b3a1a 0%,#04160a 55%,#010502 100%);transition:background .6s}
#scout-nuke.is-clear .nk-count{color:#4dff88;text-shadow:0 0 28px rgba(60,255,130,.7)}
#scout-nuke.is-clear .nk-title{color:#eafff0;text-shadow:none;animation:none}
#scout-nuke.is-clear .nk-siren{box-shadow:inset 0 0 140px 30px rgba(40,255,120,.35);animation:none}
#scout-nuke.is-clear .nk-kicker{color:#7dffaa}#scout-nuke.is-clear .nk-arc{opacity:0}#scout-nuke.is-clear .nk-tre{animation-duration:30s;filter:drop-shadow(0 0 22px rgba(60,255,130,.55))}
#scout-nuke.is-out{animation:nk-out .6s ease-in both}
html.nk-lock,html.nk-lock body{overflow:hidden!important}
#scout-nuke.nk-shake .nk-core,#scout-nuke.nk-shake .nk-tape{animation:nk-shake .7s cubic-bezier(.36,.07,.19,.97) both}
@keyframes nk-in{from{opacity:0}to{opacity:1}}
@keyframes nk-out{to{opacity:0;transform:scale(1.04)}}
@keyframes nk-flash{0%{opacity:0}8%{opacity:1}100%{opacity:0}}
@keyframes nk-wave{0%{transform:scale(.2);opacity:1}100%{transform:scale(60);opacity:0}}
@keyframes nk-siren{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes nk-tape{to{background-position:62px 0}}
@keyframes nk-spin{to{transform:rotate(360deg)}}
@keyframes nk-shake{10%,90%{translate:-3px 2px}20%,80%{translate:6px -4px}30%,50%,70%{translate:-11px 6px}40%,60%{translate:11px -6px}}
@keyframes nk-glitch{0%,100%{transform:none}4%{transform:translate(3px,-1px) skewX(-6deg)}6%{transform:translate(-3px,1px)}8%{transform:none}52%{transform:translate(-2px,0) skewX(4deg)}54%{transform:none}}
@media (prefers-reduced-motion: reduce){#scout-nuke *,#scout-nuke{animation:none!important}}
@media (max-width:560px){#scout-nuke .nk-tape span{letter-spacing:.2em;font-size:10px}#scout-nuke .nk-copy{font-size:15px}}
`;

  const TREFOIL = (() => {
    // Three 60° blades around a hub, the classic radiation sign.
    const blade = (a) => {
      const r1 = 17, r2 = 46, rad = (d) => ((d - 90) * Math.PI) / 180;
      const p = (r, d) => `${50 + r * Math.cos(rad(d))} ${50 + r * Math.sin(rad(d))}`;
      return `M${p(r1, a - 30)} L${p(r2, a - 30)} A${r2} ${r2} 0 0 1 ${p(r2, a + 30)} L${p(r1, a + 30)} A${r1} ${r1} 0 0 0 ${p(r1, a - 30)}Z`;
    };
    return `<svg class="nk-tre" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#141008"/>
<path fill="#ffcc00" d="${blade(0)} ${blade(120)} ${blade(240)}"/><circle cx="50" cy="50" r="11" fill="#ffcc00"/></svg>`;
  })();

  let root = null;
  let raf = 0;
  let embers = null;

  function show({ blast }) {
    const ms = left();
    if (ms <= 0) return;
    if (!document.getElementById("scout-nuke-css")) {
      const st = document.createElement("style");
      st.id = "scout-nuke-css";
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    const s = load();
    const strikes = Math.max(1, s.strikes || 1);
    const next = LADDER[Math.min(strikes + 1, LADDER.length) - 1];
    if (!root) {
      root = document.createElement("div");
      root.id = "scout-nuke";
      root.setAttribute("role", "alertdialog");
      root.setAttribute("aria-modal", "true");
      root.setAttribute("aria-labelledby", "nk-title");
      root.innerHTML = `
<canvas aria-hidden="true"></canvas>
<div class="nk-scan" aria-hidden="true"></div><div class="nk-siren" aria-hidden="true"></div>
<div class="nk-tape nk-tape--top" aria-hidden="true"><span>☢ SCOUT LOCKDOWN ☢ ACCESS DENIED ☢ SCOUT LOCKDOWN ☢</span></div>
<div class="nk-tape nk-tape--bot" aria-hidden="true"><span>☢ PORTFOLIO QUESTIONS ONLY ☢ NICE TRY ☢ PORTFOLIO QUESTIONS ONLY ☢</span></div>
<div class="nk-core">
  <div class="nk-sym">${TREFOIL}
    <svg class="nk-ring" viewBox="0 0 100 100" aria-hidden="true" style="transform:rotate(-90deg) scale(1.16)">
      <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,204,0,.15)" stroke-width="2"/>
      <circle class="nk-arc" cx="50" cy="50" r="48" fill="none" stroke="#ffcc00" stroke-width="2.4" stroke-linecap="round" pathLength="1000" stroke-dasharray="1000" stroke-dashoffset="0"/>
    </svg>
  </div>
  <div class="nk-kicker" data-k></div>
  <h2 class="nk-title" id="nk-title">Nuclear timeout</h2>
  <div class="nk-count" aria-hidden="true"><small>T-MINUS</small><span data-t>00:00.0</span></div>
  <p class="nk-copy">Scout only talks about Prithwiraj's portfolio: his work, his playground and his story. That move set off a lockdown, and the chat stays sealed until the clock hits zero.</p>
  <div class="nk-meta" data-m></div>
  <div class="nk-sr" aria-live="assertive" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></div>
</div>`;
      // Outside <body>, so nothing on the page can move or clip it.
      document.documentElement.appendChild(root);
      document.documentElement.classList.add("nk-lock");
      // Keep focus inside the overlay.
      root.tabIndex = -1;
      root.focus({ preventScroll: true });
      root.addEventListener("keydown", (e) => e.key === "Tab" && e.preventDefault());
      if (!reduce) startEmbers(root.querySelector("canvas"));
    }
    root.querySelector("[data-k]").textContent = `⚠ ${s.label || "Prompt injection detected"}`;
    root.querySelector("[data-m]").innerHTML =
      `Strike <b>${strikes}</b> · Lockdown <b>${fmt(s.total || ms)}</b> · Next strike <b>${fmt(next * 1000)}</b>`;
    root.querySelector(".nk-sr").textContent =
      `${s.label || "Lockdown"}. Scout is locked for ${Math.ceil(ms / 1000)} seconds.`;
    if (blast && !reduce) {
      for (let i = 0; i < 3; i++) {
        const w = document.createElement("div");
        w.className = "nk-wave";
        root.appendChild(w);
        setTimeout(() => w.remove(), 2000);
      }
      const f = document.createElement("div");
      f.className = "nk-flash";
      root.appendChild(f);
      setTimeout(() => f.remove(), 1000);
      root.classList.remove("nk-shake");
      void root.offsetWidth;
      root.classList.add("nk-shake");
      setTimeout(() => root?.classList.remove("nk-shake"), 800);
      navigator.vibrate?.([120, 60, 220]);
    }
    cancelAnimationFrame(raf);
    tick();
  }

  function tick() {
    if (!root) return;
    const s = load();
    const ms = left();
    const total = s.total || ms || 1;
    root.querySelector("[data-t]").textContent = fmt(ms, true);
    const arc = root.querySelector(".nk-arc");
    arc.setAttribute("stroke-dashoffset", String(1000 - (ms / total) * 1000));
    arc.setAttribute("stroke", ms / total < 0.25 ? "#ff3b1f" : "#ffcc00");
    if (ms <= 0) return clear();
    raf = requestAnimationFrame(tick);
  }

  function clear() {
    if (!root) return;
    root.classList.add("is-clear");
    root.querySelector("[data-k]").textContent = "✓ Radiation levels normal";
    root.querySelector(".nk-title").textContent = "All clear";
    root.querySelector("[data-t]").textContent = "00:00.0";
    root.querySelector(".nk-copy").textContent = "Scout is back online with a clean slate: the old chat was wiped. Ask about Prithwiraj's work, playground or background.";
    root.querySelector(".nk-sr").textContent = "All clear. Scout is back online.";
    wipe();
    const done = root;
    setTimeout(() => {
      done.classList.add("is-out");
      setTimeout(() => {
        done.remove();
        embers?.stop();
        embers = null;
        document.documentElement.classList.remove("nk-lock");
        if (root === done) root = null;
      }, 600);
    }, 1400);
  }

  // Glowing embers drifting up through the overlay.
  function startEmbers(canvas) {
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(2, devicePixelRatio || 1);
    let w = 0, h = 0, on = true;
    const size = () => {
      w = canvas.width = innerWidth * dpr;
      h = canvas.height = innerHeight * dpr;
    };
    size();
    addEventListener("resize", size);
    const n = innerWidth < 600 ? 50 : 110;
    const ps = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: h + Math.random() * h, r: (0.6 + Math.random() * 2.2) * dpr,
      v: (0.3 + Math.random() * 1.3) * dpr, s: Math.random() * 6.28, hue: 18 + Math.random() * 30,
    }));
    const loop = () => {
      if (!on) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ps) {
        p.y -= p.v;
        p.s += 0.02;
        p.x += Math.sin(p.s) * 0.5 * dpr;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        const a = 0.35 + 0.35 * Math.sin(p.s * 3);
        ctx.fillStyle = `hsla(${p.hue},100%,60%,${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
      requestAnimationFrame(loop);
    };
    loop();
    embers = { stop() { on = false; removeEventListener("resize", size); } };
  }

  // Still locked from an earlier page? Put the countdown back up.
  const resume = () => left() > 0 && show({ blast: false });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", resume);
  else resume();
  addEventListener("storage", (e) => e.key === KEY && resume());
})();
