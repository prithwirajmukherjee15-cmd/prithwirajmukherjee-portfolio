/* Browser-tab animation. The tab title reads "Portfolio"; the tab icon plays
   a loop: a figure pushes a heavy block very hard, one last shove, the block
   bursts into an RGB glow, then P-O-R-T-F-O-L-I-O swing in slowly one by one,
   each letter hanging from a pin and glowing RGB, while the title's letters
   dip along with it. It plays on load, rests on the glowing P, and plays again
   every 2 minutes. Ticks come from a tiny worker so the icon keeps moving while
   the visitor is on another tab. */
(() => {
  const d = document;
  const TITLE = "Portfolio";
  const WORD = "PORTFOLIO";
  d.title = TITLE;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let link = d.querySelector('link[rel~="icon"]');
  if (!link) { link = d.createElement("link"); link.rel = "icon"; d.head.appendChild(link); }
  link.type = "image/png";
  const S = 64;
  const cv = d.createElement("canvas"); cv.width = cv.height = S;
  const g = cv.getContext("2d");
  if (!g) return;

  const PUSH = 7000, WIND = 450, SHOVE = 650, GLOW = 1400, PER = 1500, HOLD = 2500;
  const T_SHOVE = PUSH + WIND, T_GLOW = T_SHOVE + SHOVE, T_WORD = T_GLOW + GLOW;
  const T_HOLD = T_WORD + WORD.length * PER, END = T_HOLD + HOLD, LOOP = 120000;
  const FONT = '800 46px "Rethink Sans", "Arial Black", system-ui, sans-serif';
  const P_PATH = new Path2D("M19 13h15.5a12.5 12.5 0 0 1 0 25H29v13H19zM29 21.5v8h5a4 4 0 0 0 0-8z");
  const t0 = performance.now();

  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const bg = () => { g.clearRect(0, 0, S, S); g.fillStyle = "#0b0b10"; rr(0, 0, S, S, 14); g.fill(); };
  const rgb = (h, x0 = 0, y0 = 0, x1 = S, y1 = S) => {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, `hsl(${h},100%,60%)`);
    gr.addColorStop(0.5, `hsl(${h + 120},100%,60%)`);
    gr.addColorStop(1, `hsl(${h + 240},100%,62%)`);
    return gr;
  };
  const glow = (h, blur) => { g.shadowColor = `hsl(${h},100%,60%)`; g.shadowBlur = blur; };
  const noGlow = () => { g.shadowBlur = 0; g.shadowColor = "transparent"; };

  function figure(bx, t, strain) {
    const j = strain ? Math.sin(t / 90) * 0.7 : 0;
    const step = strain ? Math.sin(t / 260) * 2.4 : 0;
    const x = bx + j;
    g.strokeStyle = "#f4f4f5"; g.lineWidth = 4.5; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath();
    g.moveTo(x - 18, 41); g.lineTo(x - 8, 31);                       // body, leaning in
    g.moveTo(x - 8, 31); g.lineTo(x - 3, 36); g.lineTo(x, 33);       // arm 1
    g.moveTo(x - 9, 34); g.lineTo(x - 4, 41); g.lineTo(x, 40);       // arm 2
    g.moveTo(x - 18, 41); g.lineTo(x - 25 + step, 48); g.lineTo(x - 31 + step, 55); // back leg, digging in
    g.moveTo(x - 18, 41); g.lineTo(x - 11 - step, 48); g.lineTo(x - 13 - step, 55); // front leg
    g.stroke();
    g.fillStyle = "#f4f4f5"; g.beginPath(); g.arc(x - 9, 23, 5.5, 0, 7); g.fill();
    if (strain) { // sweat flying off
      const s = (t % 1300) / 1300;
      g.fillStyle = `rgba(124,200,255,${1 - s})`;
      g.beginPath(); g.arc(x - 15 - s * 9, 19 + s * 8, 1.8, 0, 7); g.fill();
    }
  }
  function block(bx, shake, h) {
    const j = shake ? Math.sin(performance.now() / 70) * 0.35 : 0;
    if (h != null) { glow(h, 12); g.fillStyle = "#3a3f4b"; } else { g.fillStyle = "#5b6270"; }
    rr(bx + j, 28, 26, 27, 3); g.fill();
    noGlow();
    g.strokeStyle = h != null ? rgb(h, bx, 28, bx + 26, 55) : "#2a2e36"; g.lineWidth = h != null ? 3 : 2;
    rr(bx + j, 28, 26, 27, 3); g.stroke();
  }
  function ground() { g.strokeStyle = "rgba(255,255,255,.28)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 56); g.lineTo(S, 56); g.stroke(); }

  let lastTitle = "";
  const setTitle = (s) => { if (s !== lastTitle) { d.title = s; lastTitle = s; } };

  let resting = false;
  function frame() {
    const now = performance.now();
    const t = (now - t0) % LOOP;
    if (t < END) resting = false; else if (resting) return;
    const h = ((now - t0) / 9) % 360;
    bg();
    if (t < PUSH) {                                   // straining, inching forward
      const k = t / PUSH, n = 5, f = (k * n) % 1;
      const creep = Math.floor(k * n) + (f < 0.55 ? 0.5 - 0.5 * Math.cos((f / 0.55) * Math.PI) : 1);
      const bx = 30 + creep * 1.1;
      ground(); block(bx, true); figure(bx, t, true);
      setTitle(TITLE);
    } else if (t < T_SHOVE) {                         // wind up
      const bx = 36;
      ground(); block(bx, false); figure(bx - 3 * ((t - PUSH) / WIND), t, false);
      setTitle(TITLE);
    } else if (t < T_GLOW) {                          // the hard shove
      const k = (t - T_SHOVE) / SHOVE, e = 1 - Math.pow(1 - k, 3);
      ground(); block(36 + e * 30, false, k > 0.5 ? h : null); figure(33 + e * 7, t, false);
      g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 2.5;      // speed lines
      for (const y of [33, 41, 49]) { g.beginPath(); g.moveTo(30 + e * 20, y); g.lineTo(22 + e * 14, y); g.stroke(); }
      setTitle(TITLE);
    } else if (t < T_WORD) {                          // RGB burst
      const k = (t - T_GLOW) / GLOW, sz = 30 + Math.sin(k * Math.PI) * 10;
      glow(h, 18); g.fillStyle = "#1c1f27"; rr(32 - sz / 2, 32 - sz / 2, sz, sz, 6); g.fill();
      noGlow(); g.strokeStyle = rgb(h); g.lineWidth = 4; rr(32 - sz / 2, 32 - sz / 2, sz, sz, 6); g.stroke();
      if (k > 0.6) {                                  // flash
        const f = (k - 0.6) / 0.4;
        g.fillStyle = `rgba(255,255,255,${0.9 * (1 - f)})`; g.beginPath(); g.arc(32, 32, 6 + f * 40, 0, 7); g.fill();
      }
      setTitle(TITLE);
    } else if (t < T_HOLD) {                          // letters swing in, one by one
      const i = Math.floor((t - T_WORD) / PER), lt = (t - T_WORD) % PER;
      const ch = WORD[i];
      const dir = i % 2 ? 1 : -1;
      const ang = dir * 0.55 * Math.exp(-lt / 900) * Math.cos((lt / PER) * Math.PI * 2 * 0.9);
      g.save();
      g.translate(32, 4);
      g.rotate(ang);
      g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1.5;         // the string
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 9); g.stroke();
      g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 2.2, 0, 7); g.fill(); // the pin
      g.font = FONT; g.textAlign = "center"; g.textBaseline = "top";
      glow(h, 10);
      g.fillStyle = rgb(h + i * 40, -22, 10, 22, 56);
      g.fillText(ch, 0, 9);
      noGlow();
      g.restore();
      setTitle(WORD.slice(0, i) + ch.toLowerCase() + WORD.slice(i + 1));
    } else if (t >= END) {                            // rest until the next loop
      if (resting) return;
      resting = true;
      g.strokeStyle = rgb(300); g.lineWidth = 4; rr(3, 3, 58, 58, 12); g.stroke();
      g.fillStyle = rgb(0); g.fill(P_PATH, "evenodd");
      setTitle(TITLE);
    } else {                                          // settle on the glowing P
      const k = (t - T_HOLD) / HOLD;
      glow(h, 8 + Math.sin(k * Math.PI * 4) * 4);
      g.strokeStyle = rgb(h); g.lineWidth = 4; rr(3, 3, 58, 58, 12); g.stroke();
      g.fillStyle = rgb(h + 60); g.fill(P_PATH, "evenodd");
      noGlow();
      setTitle(TITLE);
    }
    try { link.href = cv.toDataURL("image/png"); } catch {}
  }

  // A worker's timer isn't slowed down in background tabs the way a page's is,
  // and a background tab is exactly where the icon is seen.
  let worker = null;
  try {
    const src = "setInterval(function(){postMessage(0)},80)";
    worker = new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })));
    worker.onmessage = frame;
  } catch { worker = null; }
  if (!worker) setInterval(frame, 80);
  const start = () => frame();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(start); else start();
})();
