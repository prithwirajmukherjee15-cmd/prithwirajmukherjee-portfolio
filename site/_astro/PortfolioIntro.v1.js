/* Portfolio intro: a figure shoves a heavy block, the block bursts into RGB
   light and becomes PORTFOLIO, every letter swinging. Plays once per session
   (add ?intro to the URL to see it again). The tab icon plays along. */
(() => {
  const d = document, H = d.documentElement;
  const FAV = "/favicon.svg";
  const KEY = "pm.intro";
  const force = /[?&]intro\b/.test(location.search);
  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ((seen || reduced) && !force) return;
  try { sessionStorage.setItem(KEY, "1"); } catch {}

  const css = `
#pm-intro{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;overflow:hidden;
  background:radial-gradient(120% 90% at 50% 62%,#16161f 0%,#0a0a0e 55%,#050507 100%);
  color:#f4f4f5;font-family:"Rethink Sans",system-ui,sans-serif;cursor:pointer;
  -webkit-tap-highlight-color:transparent;user-select:none}
#pm-intro.pi-out{animation:pi-out .62s cubic-bezier(.7,0,.2,1) forwards;pointer-events:none}
@keyframes pi-out{to{clip-path:inset(0 0 100% 0);}}
#pm-intro .pi-wrap{position:relative;width:min(820px,96vw);aspect-ratio:800/260}
#pm-intro svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transition:opacity .35s ease-out}
#pm-intro.pi-word-on svg{opacity:0}
#pm-intro .pi-line{stroke:#f4f4f5;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;fill:none}
#pm-intro .pi-leg-b,#pm-intro .pi-leg-f{transform-box:view-box;transform-origin:95px 175px}
#pm-intro.pi-pushing .pi-leg-b{animation:pi-step .34s ease-in-out infinite alternate}
#pm-intro.pi-pushing .pi-leg-f{animation:pi-step .34s ease-in-out infinite alternate-reverse}
@keyframes pi-step{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}
#pm-intro.pi-pushing .pi-man-in,#pm-intro.pi-pushing .pi-blk-in{animation:pi-strain .07s steps(2) infinite}
@keyframes pi-strain{0%{transform:translate(.9px,-.6px)}50%{transform:translate(-.9px,.5px)}100%{transform:translate(.5px,.8px)}}
#pm-intro .pi-sweat circle{fill:#7cc8ff;opacity:0;transform-box:fill-box}
#pm-intro.pi-pushing .pi-sweat circle{animation:pi-drip .7s ease-out infinite}
#pm-intro.pi-pushing .pi-sweat circle:nth-child(2){animation-delay:.23s}
#pm-intro.pi-pushing .pi-sweat circle:nth-child(3){animation-delay:.46s}
@keyframes pi-drip{0%{opacity:0;transform:translate(0,0) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translate(-26px,22px) scale(1)}}
#pm-intro .pi-dust circle{fill:#9ca3af;opacity:0;transform-box:fill-box;transform-origin:center}
#pm-intro.pi-pushing .pi-dust circle{animation:pi-puff .55s ease-out infinite}
#pm-intro.pi-pushing .pi-dust circle:nth-child(2){animation-delay:.18s}
#pm-intro.pi-pushing .pi-dust circle:nth-child(3){animation-delay:.36s}
@keyframes pi-puff{0%{opacity:.55;transform:translate(0,0) scale(.4)}100%{opacity:0;transform:translate(-30px,-14px) scale(2.2)}}
#pm-intro .pi-grit{font:800 13px/1 "Rethink Sans",system-ui,sans-serif;letter-spacing:.18em;fill:#8a909c}
#pm-intro .pi-speed line{stroke:#f4f4f5;stroke-width:4;stroke-linecap:round;opacity:0}
#pm-intro.pi-shove .pi-speed line{animation:pi-speed .38s ease-out forwards}
#pm-intro.pi-shove .pi-speed line:nth-child(2){animation-delay:.04s}
#pm-intro.pi-shove .pi-speed line:nth-child(3){animation-delay:.08s}
@keyframes pi-speed{0%{opacity:0;transform:translateX(30px)}30%{opacity:.85}100%{opacity:0;transform:translateX(-40px)}}
#pm-intro .pi-blk rect.pi-face{transition:stroke .2s}
#pm-intro.pi-hot .pi-blk{animation:pi-hot .24s linear infinite}
#pm-intro.pi-hot .pi-blk rect.pi-face{stroke:#ff2a55}
@keyframes pi-hot{0%{filter:drop-shadow(0 0 10px #ff2a55) drop-shadow(0 0 26px #ff2a55)}33%{filter:drop-shadow(0 0 10px #2bff88) drop-shadow(0 0 26px #2bff88)}66%{filter:drop-shadow(0 0 10px #2a7bff) drop-shadow(0 0 26px #2a7bff)}100%{filter:drop-shadow(0 0 10px #ff2a55) drop-shadow(0 0 26px #ff2a55)}}
#pm-intro .pi-flash{position:absolute;left:50%;top:65.4%;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;
  background:radial-gradient(circle,#fff 0%,rgba(255,255,255,.7) 30%,rgba(255,255,255,0) 70%);opacity:0;pointer-events:none}
#pm-intro.pi-boom .pi-flash{animation:pi-flash .55s ease-out forwards}
@keyframes pi-flash{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(70)}}
#pm-intro .pi-ring{position:absolute;left:50%;top:65.4%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;
  border:3px solid transparent;background:conic-gradient(#ff2a55,#ffb000,#2bff88,#00d4ff,#2a7bff,#ff3df0,#ff2a55) border-box;
  -webkit-mask:linear-gradient(#000 0 0) padding-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) padding-box exclude,linear-gradient(#000 0 0);
  opacity:0;pointer-events:none}
#pm-intro.pi-boom .pi-ring{animation:pi-ring .8s cubic-bezier(.1,.7,.3,1) forwards}
#pm-intro.pi-boom .pi-ring.r2{animation-delay:.09s}
@keyframes pi-ring{0%{opacity:1;transform:scale(.6)}100%{opacity:0;transform:scale(7)}}
#pm-intro .pi-word{position:absolute;left:50%;top:65.4%;transform:translate(-50%,-50%);margin:0;white-space:nowrap;
  font-weight:800;font-size:clamp(44px,13vw,150px);line-height:1;letter-spacing:.04em;
  filter:hue-rotate(0deg) drop-shadow(0 0 10px rgba(255,42,85,.65)) drop-shadow(0 0 34px rgba(0,190,255,.45));
  animation:pi-rgb 2.2s linear infinite}
@keyframes pi-rgb{to{filter:hue-rotate(360deg) drop-shadow(0 0 10px rgba(255,42,85,.65)) drop-shadow(0 0 34px rgba(0,190,255,.45))}}
#pm-intro .pi-l{display:inline-block;opacity:0;transform-origin:50% 0;margin:0 .025em;
  background:linear-gradient(90deg,#ff2a55,#ffb000,#2bff88,#00d4ff,#2a7bff,#ff3df0,#ff2a55);
  background-size:900% 100%;background-position:calc(var(--i) * 12.5%) 50%;
  -webkit-background-clip:text;background-clip:text;color:transparent}
#pm-intro.pi-word-on .pi-l{animation:pi-drop .5s cubic-bezier(.2,1.5,.4,1) calc(var(--i) * 55ms) both,
  pi-swing 1.5s cubic-bezier(.36,0,.2,1) calc(var(--i) * 55ms) both,
  pi-sway 1.1s ease-in-out calc(1.5s + var(--i) * 55ms) infinite alternate}
@keyframes pi-drop{0%{opacity:0;translate:0 -70%}100%{opacity:1;translate:0 0}}
@keyframes pi-swing{0%{rotate:-22deg}22%{rotate:16deg}42%{rotate:-10deg}60%{rotate:7deg}78%{rotate:-5deg}100%{rotate:5deg}}
@keyframes pi-sway{from{rotate:5deg}to{rotate:-5deg}}
#pm-intro .pi-skip{position:absolute;right:clamp(14px,3vw,28px);bottom:clamp(14px,3vw,26px);border:1px solid rgba(255,255,255,.16);
  background:rgba(255,255,255,.04);color:rgba(244,244,245,.7);font:500 13px/1 "Manrope",system-ui,sans-serif;
  padding:9px 14px;border-radius:999px;cursor:pointer;letter-spacing:.02em}
#pm-intro .pi-skip:hover{color:#fff;border-color:rgba(255,255,255,.4)}
`;
  const style = d.createElement("style");
  style.id = "pm-intro-css";
  style.textContent = css;
  (d.head || H).appendChild(style);

  const letters = [..."PORTFOLIO"].map((c, i) => `<span class="pi-l" style="--i:${i}">${c}</span>`).join("");
  const root = d.createElement("div");
  root.id = "pm-intro";
  root.setAttribute("role", "presentation");
  root.innerHTML = `
<div class="pi-wrap">
  <svg viewBox="0 0 800 260" aria-hidden="true">
    <defs>
      <linearGradient id="piConc" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#4a505d"/><stop offset="1" stop-color="#2c3039"/>
      </linearGradient>
    </defs>
    <line x1="0" y1="231" x2="800" y2="231" stroke="rgba(255,255,255,.14)" stroke-width="2"/>
    <g class="pi-blk"><g class="pi-blk-in">
      <g class="pi-speed"><line x1="112" y1="140" x2="140" y2="140"/><line x1="100" y1="172" x2="140" y2="172"/><line x1="114" y1="204" x2="140" y2="204"/></g>
      <rect class="pi-face" x="150" y="110" width="120" height="120" rx="7" fill="url(#piConc)" stroke="#1a1d24" stroke-width="3"/>
      <path d="M170 130l18 14-6 16M250 196l-16-10 4-18" stroke="#23262e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="162" cy="122" r="3" fill="#23262e"/><circle cx="258" cy="122" r="3" fill="#23262e"/>
      <circle cx="162" cy="218" r="3" fill="#23262e"/><circle cx="258" cy="218" r="3" fill="#23262e"/>
      <text class="pi-grit" x="210" y="176" text-anchor="middle">1 TON</text>
    </g></g>
    <g class="pi-man"><g class="pi-man-in">
      <g class="pi-dust"><circle cx="40" cy="226" r="6"/><circle cx="46" cy="228" r="5"/><circle cx="36" cy="224" r="4"/></g>
      <g class="pi-leg-b"><polyline class="pi-line" points="95,175 70,201 44,228"/></g>
      <g class="pi-leg-f"><polyline class="pi-line" points="95,175 119,199 109,229"/></g>
      <line class="pi-line" x1="95" y1="175" x2="128" y2="138"/>
      <polyline class="pi-line" points="128,138 141,153 150,146"/>
      <polyline class="pi-line" points="125,143 136,164 150,161"/>
      <circle cx="131" cy="115" r="14" fill="#f4f4f5"/>
      <g class="pi-sweat"><circle cx="124" cy="104" r="3"/><circle cx="120" cy="110" r="2.5"/><circle cx="127" cy="100" r="2"/></g>
    </g></g>
  </svg>
  <div class="pi-flash"></div><div class="pi-ring"></div><div class="pi-ring r2"></div>
  <p class="pi-word" aria-label="Portfolio">${letters}</p>
</div>
<button type="button" class="pi-skip" aria-label="Skip intro">Skip</button>`;
  H.appendChild(root);
  const prevOverflow = H.style.overflow;
  H.style.overflow = "hidden";

  const $ = (s) => root.querySelector(s);
  const man = $(".pi-man"), blk = $(".pi-blk"), word = $(".pi-word");
  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const anims = [];
  const anim = (el, kf, opt) => { if (el.animate) anims.push(el.animate(kf, opt)); };
  const tx = (x) => ({ transform: `translateX(${x}px)` });

  // ---- tab icon plays along -------------------------------------------------
  let link = d.querySelector('link[rel~="icon"]');
  if (!link) { link = d.createElement("link"); link.rel = "icon"; (d.head || H).appendChild(link); }
  const cv = d.createElement("canvas"); cv.width = cv.height = 64;
  const g = cv.getContext && cv.getContext("2d");
  const t0 = performance.now();
  const pushX = (t) => (t < 1400 ? (t / 1400) * 5 : t < 1520 ? 5 : Math.min(5 + ((t - 1520) / 380) * 13, 18));
  function drawFav() {
    if (!g) return;
    const t = performance.now() - t0;
    g.clearRect(0, 0, 64, 64);
    g.fillStyle = "#0b0b10"; g.beginPath(); g.roundRect ? g.roundRect(0, 0, 64, 64, 15) : g.rect(0, 0, 64, 64); g.fill();
    if (t < 1950) {
      const x = pushX(t), j = t < 1400 ? (Math.random() - 0.5) * 1.4 : 0;
      g.fillStyle = "#5b6270"; g.fillRect(28 + x + j, 22, 26, 30);
      g.strokeStyle = "#f4f4f5"; g.lineWidth = 4.5; g.lineCap = "round"; g.lineJoin = "round";
      const m = Math.min(x, 9) + j;
      g.beginPath(); g.moveTo(4 + m, 52); g.lineTo(14 + m, 40); g.lineTo(23 + m, 30); g.lineTo(28 + m, 34);
      g.moveTo(14 + m, 40); g.lineTo(18 + m, 52); g.stroke();
      g.fillStyle = "#f4f4f5"; g.beginPath(); g.arc(23 + m, 22, 5, 0, 7); g.fill();
      g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 53); g.lineTo(64, 53); g.stroke();
    } else {
      const h = (t / 4) % 360;
      const gr = g.createLinearGradient(0, 0, 64, 64);
      gr.addColorStop(0, `hsl(${h},100%,60%)`); gr.addColorStop(0.5, `hsl(${h + 120},100%,60%)`); gr.addColorStop(1, `hsl(${h + 240},100%,60%)`);
      g.strokeStyle = gr; g.lineWidth = 4; g.beginPath(); g.roundRect ? g.roundRect(3, 3, 58, 58, 12) : g.rect(3, 3, 58, 58); g.stroke();
      g.fillStyle = gr;
      g.fill(new Path2D("M19 13h15.5a12.5 12.5 0 0 1 0 25H29v13H19zM29 21.5v8h5a4 4 0 0 0 0-8z"), "evenodd");
    }
    try { link.href = cv.toDataURL("image/png"); } catch {}
  }
  const favTimer = g ? setInterval(drawFav, 90) : 0;
  drawFav();

  // ---- the scene --------------------------------------------------------------
  root.classList.add("pi-pushing");
  const PUSH = 1400, WIND = 120, SHOVE = 380;
  const pushKf = [tx(0), { ...tx(7), offset: 0.14 }, { ...tx(7), offset: 0.26 }, { ...tx(26), offset: 0.44 },
    { ...tx(26), offset: 0.55 }, { ...tx(45), offset: 0.74 }, { ...tx(47), offset: 0.84 }, tx(60)];
  anim(man, pushKf, { duration: PUSH, fill: "forwards", easing: "ease-in-out" });
  anim(blk, pushKf, { duration: PUSH, fill: "forwards", easing: "ease-in-out" });

  at(PUSH, () => {
    root.classList.remove("pi-pushing");
    anim(man, [tx(60), tx(50), tx(96), tx(90)], { duration: WIND + SHOVE, fill: "forwards", easing: "cubic-bezier(.3,0,.2,1)" });
  });
  at(PUSH + WIND, () => {
    root.classList.add("pi-shove");
    anim(blk, [tx(60), { ...tx(196), offset: 0.85 }, tx(190)], { duration: SHOVE, fill: "forwards", easing: "cubic-bezier(.15,.8,.3,1)" });
  });
  const HIT = PUSH + WIND + SHOVE;
  at(HIT, () => { root.classList.add("pi-hot"); if (navigator.vibrate) try { navigator.vibrate(30); } catch {} });
  at(HIT + 200, () => {
    root.classList.add("pi-boom");
    blk.style.transformBox = "fill-box"; blk.style.transformOrigin = "center";
    anim(blk, [{ transform: "translateX(190px) scale(1)", opacity: 1, filter: "blur(0)" },
      { transform: "translateX(190px) scale(1.5)", opacity: 0, filter: "blur(6px)" }],
      { duration: 260, fill: "forwards", easing: "ease-out" });
    anim(man, [{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: "forwards" });
    root.classList.add("pi-word-on");
  });
  const END = HIT + 200 + 1700;

  let done = false;
  function finish() {
    if (done) return; done = true;
    timers.forEach(clearTimeout);
    clearInterval(favTimer);
    link.href = FAV;
    root.classList.add("pi-out");
    setTimeout(() => {
      anims.forEach((a) => { try { a.cancel(); } catch {} });
      root.remove(); style.remove();
      H.style.overflow = prevOverflow;
      d.dispatchEvent(new CustomEvent("portfolio:intro-done"));
    }, 640);
  }
  at(END, finish);
  root.addEventListener("click", finish);
  addEventListener("keydown", function k(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    removeEventListener("keydown", k); finish();
  });
  // Never leave the page covered, whatever happens to the timers.
  setTimeout(finish, END + 2500);
})();
