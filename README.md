# Portfolio (clone of designedbybhupesh.in)

A pixel-for-pixel copy of https://designedbybhupesh.in, reverse engineered with
[REA](https://github.com/morluto/rea) and served by a small Express server that
re-implements the original site's backend.

**Live:** https://prithwirajmukherjee.netlify.app (labelled as an unofficial
copy and kept out of search engines until the content is replaced).

> **Before you publish this as your own portfolio:** every name, photo, case
> study, testimonial, résumé, song and 3D model in `site/` belongs to Bhupesh
> Parmar and the people credited there. Replace them with your own content.
> The contact email and chat fallback come from `CONTACT_EMAIL` (see below),
> but the page text itself still says Bhupesh and must be edited in `site/`.

## What's in here

| Path | What it is |
| --- | --- |
| `site/` | The built pages, CSS, JS bundles and assets of the original site (all 10 routes: `/`, `/about`, `/playground`, `/work/*`, `/play/knight`, `/play/pen-fight`, 404) |
| `server/index.ts` | Express server: static site + the APIs the pages call |
| `scripts/mirror-site.py` | Crawler that re-downloads the site into `site/` |
| `scripts/sanitize-site.py` | Removes the original owner's Google Analytics, Clarity and Vercel Insights |
| `scripts/verify-site.mjs` | Playwright sweep: every page at 1440px and 390px, fails on any missing asset or page error |
| `scripts/inspect-interactions.mjs` | Interaction audit: hovers and clicks every wired-up element on the original and on the copy and reports where they behave differently |
| `scripts/build-netlify.mjs`, `netlify/functions/` | Netlify build (adds the unofficial-copy label) and the same APIs as Netlify Functions |

The original owner's analytics IDs were stripped, so visits to this copy are not
reported to them.

## Features and the backend behind them

| Feature | Route | Notes |
| --- | --- | --- |
| Guestbook wall (signature pad, generative card art) | `GET/POST /api/guestbook` | Stored in `data/guestbook.json`; starts empty |
| Contact sheet | `POST /api/contact` | Appended to `data/contact.jsonl`; optional `CONTACT_WEBHOOK_URL` forwards each message |
| "Ask Scout" AI chat blob | `POST /api/chat` | Streams answers from Claude using the site's own page text as context; needs `ANTHROPIC_API_KEY` |
| Scout's voice | `POST /api/speak` | Optional TTS proxy (`TTS_ENDPOINT`), must return `{ audio: base64, marks: [{ t, w }] }`; without it the chat stays silent |
| Password-gated case studies (`/work/tbs`, `/work/tbs-dashboard`) | `POST /work/unlock` | Checks `CASE_STUDY_PASSWORD`, sets a signed cookie, then serves `private/work/<slug>/index.html` |

Everything else (Lenis smooth scroll, WebGL water surface, liquid-metal and
reflective buttons, music blob with four tracks, contact-sheet shader,
scroll-driven case-study boards, the Three.js knight game, pen-fight game,
custom cursor, nudges) runs client-side from the original bundles in
`site/_astro` and `site/play`.

## Run it

```bash
pnpm install
pnpm build
pnpm start            # http://localhost:3000
```

Development with auto-reload: `pnpm dev`.

### Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | Port |
| `ANTHROPIC_API_KEY` | unset | Enables the chat |
| `CHAT_MODEL` | `claude-opus-5-5` | Model for the chat |
| `CONTACT_EMAIL` | the original's address | Shown in chat fallback messages |
| `CONTACT_WEBHOOK_URL` | unset | Forward contact messages |
| `CASE_STUDY_PASSWORD` | unset (gate never opens) | Password for locked case studies |
| `COOKIE_SECRET` | random per start | Set it so unlocks survive restarts |
| `TTS_ENDPOINT`, `TTS_API_KEY` | unset | Voice for the chat |
| `DATA_DIR`, `PRIVATE_DIR`, `SITE_DIR` | `data/`, `private/`, `site/` | Storage locations |

## Known gaps

- The two TBS case studies are password-protected on the original, so only
  their lock screens could be copied. Put your own unlocked pages in
  `private/work/tbs/index.html` and `private/work/tbs-dashboard/index.html`.
- The original's chat system prompt and voice provider are server-side and
  were not observable; the chat here is a re-implementation.
- Three knight-game files (`Floor_C.jpg`, `golden-brown.mp3`, `track.mp3`) are
  missing on the original site as well, so they 404 here too.
- The playground's card order and the nudge text are randomised on every load,
  exactly as on the original.

## Verify

```bash
pnpm start &
pnpm test:e2e
```
