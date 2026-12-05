# REA findings: designedbybhupesh.in

Captured 2026-12-05 with REA 7.0.0 (`npx rea-agents`) against a headless Chromium
over CDP.

1. `list-browser-targets` → one page target, `https://designedbybhupesh.in/`.
2. `inspect-web-page --include-script-sources` → 29 scripts (11 Astro island
   bundles under `/_astro`, 16 inline scripts, 2 Vercel scripts).
3. `export-web-scripts` → scripts written with a verified manifest.
4. `analyze-javascript-application` → static parse of all 29 files.

Backend contracts recovered from the bundles (observed in source, not executed):

| Bundle | Call | Request | Response |
| --- | --- | --- | --- |
| Guestbook | `GET /api/guestbook` | – | `{ entries, total }` |
| Guestbook | `POST /api/guestbook` | `{ name, reason, note, sign, art }` | `{ entries, total }` or `{ error }` |
| ContactSheet | `POST /api/contact` | `{ name, email, topic, message }` | `{ ok: true }` or `{ error, field?, fallback?: "mailto" }` |
| AiBlob | `POST /api/chat` | `{ messages: [{ role, content }] }` (last 8) | SSE `data: {"text"}` … `data: [DONE]`, or `{ error }` |
| AiBlob | `POST /api/speak` | `{ text }` | `{ audio: base64, marks: [{ t, w }] }` |
| inline lock script | `POST /work/unlock` | multipart `next`, `password` | `{ next }` or `{ error }` |

Runtime-only assets (3D models, textures, case-study thumbnails) were found by a
Playwright sweep of every page and fetched until no same-origin request failed.
