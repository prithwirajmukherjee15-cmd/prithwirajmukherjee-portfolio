# Last Bench (pen fight)

Source for the game served at `/play/pen-fight/`.

The original project had no repository, so this source was recovered from the
compiled bundle that shipped on the portfolio: three.js was split out and the
game code now imports the real `three` package (r187) and its addons. Local
names inside `src/main.js` are still the short ones from the minified build.

```bash
pnpm build:game          # minified build into site/play/pen-fight/
node games/last-bench/build.mjs --dev   # unminified, with inline source map
```

- `index.html`: page template; the build replaces `<!-- BUILD:ASSETS -->`
  with hashed script and stylesheet tags.
- `src/main.js`: the game.
- `src/style.css`: HUD, menus and loader styles.
