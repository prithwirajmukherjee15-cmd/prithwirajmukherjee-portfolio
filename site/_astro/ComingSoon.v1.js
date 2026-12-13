// Social links that aren't live yet (Medium, X): show a "Coming soon" bubble
// on hover, focus or tap, and never navigate.
(() => {
  if (window.__comingSoon) return;
  window.__comingSoon = true;
  const css = `
[data-soon]{position:relative;cursor:default}
[data-soon]::after{content:"Coming soon";position:absolute;left:50%;bottom:calc(100% + 10px);z-index:50;
  translate:-50% 4px;opacity:0;pointer-events:none;white-space:nowrap;
  padding:6px 10px;border-radius:999px;background:#101322;color:#fff;
  font:600 12px/1 var(--font-ui,"Rethink Sans",system-ui,sans-serif);letter-spacing:.01em;
  box-shadow:0 6px 18px rgba(10,14,40,.28);transition:opacity .18s ease,translate .18s ease}
[data-soon]::before{content:"";position:absolute;left:50%;bottom:calc(100% + 4px);z-index:50;width:10px;height:10px;
  translate:-50% 4px;rotate:45deg;background:#101322;opacity:0;pointer-events:none;transition:opacity .18s ease,translate .18s ease}
[data-soon]:hover::after,[data-soon]:focus-visible::after,[data-soon].is-soon::after,
[data-soon]:hover::before,[data-soon]:focus-visible::before,[data-soon].is-soon::before{opacity:1;translate:-50% 0}
@media (prefers-reduced-motion: reduce){[data-soon]::after,[data-soon]::before{transition:none}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest?.("[data-soon]");
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      // Taps have no hover, so show the bubble for a moment.
      a.classList.add("is-soon");
      clearTimeout(a.__soonT);
      a.__soonT = setTimeout(() => a.classList.remove("is-soon"), 1600);
    },
    true,
  );
})();
