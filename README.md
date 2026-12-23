<div align="center">

# Prithwiraj Mukherjee · Portfolio

**Brand marketer. I turn good products into stories people repeat.**

[**prithwirajmukherjee.vercel.app**](https://prithwirajmukherjee.vercel.app) &nbsp;·&nbsp;
[Case studies](#case-studies) &nbsp;·&nbsp;
[Playground](#the-playground) &nbsp;·&nbsp;
[Run it locally](#run-it-locally)

![Vercel](https://img.shields.io/badge/deployed_on-Vercel-000?logo=vercel&logoColor=white)
![Node](https://img.shields.io/badge/node-22-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/backend-TypeScript-3178C6?logo=typescript&logoColor=white)
![three.js](https://img.shields.io/badge/games-three.js-000?logo=threedotjs&logoColor=white)
![No AI key](https://img.shields.io/badge/chat-no_API_key_needed-4f46e5)

<br>

<img src="docs/readme/banner.jpg" alt="The portfolio's home page on a laptop and a phone" width="100%">

</div>

<br>

## Contents

- [What's inside](#whats-inside)
- [A tour of the site](#a-tour-of-the-site)
  - [The work](#the-work)
  - [The journey so far](#the-journey-so-far)
  - [Case studies](#case-studies)
  - [Scout, the chat that can't be talked into anything](#scout-the-chat-that-cant-be-talked-into-anything)
  - [Contact and "Leave a note"](#contact-and-leave-a-note)
  - [Notes from people I've worked with](#notes-from-people-ive-worked-with)
  - [The playground](#the-playground)
  - [Small things](#small-things)
  - [Built like a campaign](#built-like-a-campaign)
  - [The one-page CV](#the-one-page-cv)
- [How it's built](#how-its-built)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Environment variables](#environment-variables)
- [Deploying](#deploying)
- [Editing the case studies](#editing-the-case-studies)
- [Updating the link previews](#updating-the-link-previews)
- [Updating the CV](#updating-the-cv)

## What's inside

| | |
| --- | --- |
| **Four marketing case studies** | DropDial, Dapper Den, Traackly and Svaagat Travels, each with an interactive scroll board and a long-form read |
| **Scout** | A chat assistant that answers questions about the portfolio, with no AI service and no API key |
| **Lockdown** | Prompt injection, probing or flooding Scout triggers a full-screen countdown that doubles with every strike |
| **Contact form** | Messages land in my inbox through Resend, with a backup copy in Vercel Blob |
| **Playground** | Four small things I built: a 3D pen fight, drawing in the air, a knight game and a task board |
| **The browser tab** | The tab icon plays its own short animation every two minutes |
| **Visitor analytics** | Visitors, pages, sources, countries, devices, UTM campaigns and CV opens, with no cookies |
| **One-page CV** | A creative A4 CV in the site's style, with real text that applicant tracking systems can read |
| **Link previews** | A designed preview card for every page shared on LinkedIn, WhatsApp or X, one per case study |
| **Fast and findable** | Plain static pages with a few serverless functions, a sitemap, open indexing and a title Google can find by name |

## A tour of the site

### The work

Each card leads with what the project did for the brand rather than the tools
used: the positioning, the message, the launch.

<img src="docs/readme/work.jpg" alt="The work section with the DropDial and Dapper Den cards" width="100%">

### The journey so far

University, retail, operations, a master's in France and brand marketing at
BAWSE's athletic division, Sweat Supply, on one timeline.

<img src="docs/readme/journey.jpg" alt="The journey timeline from Sister Nivedita University to the next chapter" width="100%">

### Case studies

Every case study opens with a choice: **Interactive**, a scroll-driven board
with a cold-open intro, or **Read**, a long-form article with a contents rail.

<table>
  <tr>
    <td width="50%"><img src="docs/readme/case-interactive.jpg" alt="DropDial case study, interactive mode"></td>
    <td width="50%"><img src="docs/readme/case-read.jpg" alt="DropDial case study, read mode"></td>
  </tr>
  <tr>
    <td align="center"><sub>Interactive</sub></td>
    <td align="center"><sub>Read</sub></td>
  </tr>
</table>

| Case study | The brief, in one line |
| --- | --- |
| [**DropDial**](https://prithwirajmukherjee.vercel.app/work/dropdial/) | Taking a free, open-source file converter to market in 11 languages: positioning, message, website and launch |
| [**Dapper Den**](https://prithwirajmukherjee.vercel.app/work/dapperden/) | A store that answers the next doubt first: auditing an Indian streetwear store's journey and rebuilding it as a working shop |
| [**Traackly**](https://prithwirajmukherjee.vercel.app/work/traackly/) | Every change reaches the floor |
| [**Svaagat Travels**](https://prithwirajmukherjee.vercel.app/work/svaagat/) | Four travel desks, one portal |

### Scout, the chat that can't be talked into anything

The smiling blob in the corner is **Scout**. It answers questions about my
work, background and availability, and only from what the portfolio itself
says. There is no language model behind it: Scout matches a question against
hand-written topics (`lib/scout.ts`), so it can't make anything up and it
costs nothing to run.

Anyone who tries prompt injection, asks for its system prompt, sends code or
floods it is locked out (`lib/guard.ts`). Lockouts last 30 s, 1 min, 2 min,
5 min and then 10 min, and survive a page reload. The conversation is cleared
when a lockout ends.

<table>
  <tr>
    <td width="50%"><img src="docs/readme/scout.jpg" alt="Scout answering a question about Sweat Supply"></td>
    <td width="50%"><img src="docs/readme/lockdown.jpg" alt="The full-screen lockdown countdown"></td>
  </tr>
  <tr>
    <td align="center"><sub>Asking about Sweat Supply</sub></td>
    <td align="center"><sub>Trying to break it</sub></td>
  </tr>
</table>

### Contact and "Leave a note"

The contact sheet asks for a name, an email, a topic and a message, then
delivers it in two ways at once: an email to my inbox through
[Resend](https://resend.com) (replying goes straight to the sender) and a copy
in Vercel Blob as a backup. The visitor sees an error only if both fail.

**Leave a note**, under the testimonials, opens the same sheet with the topic
fixed to *Leave a note* and a prompt that suits a testimonial.

<img src="docs/readme/contact.jpg" alt="The contact sheet opened from Leave a note, with the topic locked" width="100%">

### Notes from people I've worked with

The first note comes from Professor Saïd Elgani, who taught me Information
Systems Management at ESSCA. It quotes his recommendation letter in English,
with a *Read the original* button that switches to his exact French, and
carries the letter's strongest words as a stamp: *Avis très favorable*. The
ESSCA logo stands in for a photo.

The other three cards stay locked until their notes arrive: each reads
*Unlocking Soon* and has a red question mark where the photo will go.

<img src="docs/readme/notes.jpg" alt="The notes board: Professor Elgani's card with an Avis très favorable stamp, next to three locked cards reading Unlocking Soon" width="100%">

### The playground

Four things I made for fun, each a full page of its own.

<img src="docs/readme/playground.jpg" alt="The playground grid" width="100%">

| | |
| --- | --- |
| [**Last Bench**](https://prithwirajmukherjee.vercel.app/play/pen-fight) | A 3D pen-flicking duel on a classroom desk, built with three.js (source in `games/last-bench/`) |
| [**Air draw**](https://prithwirajmukherjee.vercel.app/play/air-draw) | Write in the air with your finger through the webcam: point to draw, sweep a palm to erase, pinch to move a line, record clips |
| [**The Knight & the Princess**](https://prithwirajmukherjee.vercel.app/play/knight) | A small 3D adventure that runs in the browser |
| [**Task board**](https://prithwirajmukherjee.vercel.app/play/task-board) | Sticky notes with checklists, reminders, a focus timer, voice notes, desktop pins and calendar export |

### Small things

**The browser tab.** The tab title reads *Portfolio*. Its icon plays a
25-second animation: a stick figure slowly pushes a heavy block, gives it one
last shove, the block bursts into an RGB glow and the letters P-O-R-T-F-O-L-I-O
swing in one at a time, each hanging from a pin. The title marks the current
letter as it goes. It plays again every two minutes, keeps running in a
background tab, and stays still for visitors who prefer reduced motion
(`site/_astro/TabAnim.v1.js`).

<img src="docs/readme/tab-animation.gif" alt="The tab icon animation: a figure pushes a block, then PORTFOLIO swings in letter by letter" width="100%">

**The loader.** The first time someone opens the site on a desktop, a short loader greets the visitor
with a marketing joke, such as *"A/B testing this loading screen"* or
*"Removing 'revolutionary' from the copy"*.

**On a phone.** The pages and case studies are laid out for small screens.

<img src="docs/readme/mobile.jpg" alt="Four mobile screens: home, a work card, the journey and a case study" width="100%">

### Built like a campaign

A portfolio is a launch, so this one is measured and made to travel like one.

**Every share has a cover.** Paste any page into LinkedIn, WhatsApp or X and it
opens with a designed preview card instead of a bare link. The home page card
puts the name, the line and the proof up front. Each case study gets its own,
drawn in that project's world: DropDial's dial with file types flying in, a
Dapper Den drop poster that answers shoppers' doubts, a Traackly work order
stamped *acknowledged*, and a Svaagat boarding pass from four sites to one
portal. Every card is under 150 KB, because WhatsApp drops heavier previews.

<img src="docs/readme/link-previews.jpg" alt="The five link preview cards: the home page card with name, headline, open-to-work label and logos, then the DropDial, Dapper Den, Traackly and Svaagat case-study cards" width="100%">

**Every visit is counted.** [Vercel Web Analytics](https://vercel.com/docs/analytics)
tracks visitors, pages, where people came from, countries, devices and UTM
campaigns. It sets no cookies, so there's no consent banner. Tagging each link
by where it's shared shows which channel brings people in:

```text
https://prithwirajmukherjee.vercel.app/?utm_source=linkedin&utm_campaign=jan-post
```

**CV opens count too.** A direct PDF link is invisible to page analytics, so
every CV button opens `/cv` in a new tab. That page records the visit, then
shows the PDF half a second later. CV opens divided by visitors is the
portfolio's conversion rate.

**My own visits don't.** Opening any page with `?notrack` stops counting that
browser; `?notrack=0` turns it back on.

**Findable by name.** Google reads the home page as *Prithwiraj Mukherjee —
Brand Marketer*, with structured data that links the site to LinkedIn,
Instagram and GitHub. The browser tab still reads *Portfolio* from the first
moment, and its animation is unchanged.

### The one-page CV

The CV is designed like a launch page, and it still fits on one A4 page:

- **Core skills first.** Four cards under the name show brand launch,
  positioning and copy, go-to-market, and CX and conversion, each backed by a
  real result.
- **A journey line with logos.** It runs from Sister Nivedita University to
  Decathlon, National Carbon Brush Products, ESSCA and Sweat Supply by BAWSE,
  and ends on *"2027 · Your team?"*
- **Projects as mini posters**, in the colours of their case studies, each
  linking to the case study and its GitHub repository.
- **A QR code to the portfolio** and links tagged `utm_source=cv`, so visits
  that start from the CV show up in the analytics.

The text is real, selectable text, not an image, so applicant tracking systems
can read it.

<p align="center"><img src="docs/readme/cv.jpg" alt="The one-page CV: name and photo, four core-skill cards, a journey line with company logos, work experience, education and skills, project cards and a QR code" width="70%"></p>

[Open the CV](https://prithwirajmukherjee.vercel.app/cv) ·
[How to update it](#updating-the-cv)

## How it's built

The site is plain HTML, CSS and JavaScript in `site/`. There is no front-end
framework to build. A few small TypeScript functions handle everything that
needs a server.

| Layer | What it uses |
| --- | --- |
| Pages | Static HTML and CSS, Lenis smooth scrolling, WebGL shaders for the water and liquid-metal effects |
| Games | three.js, bundled with esbuild |
| API | Vercel Functions in `api/` (Netlify Functions and an Express server do the same job) |
| Chat | Rule-based answers (`lib/scout.ts`) and an abuse guard (`lib/guard.ts`) |
| Email | Resend's REST API, called with `fetch` |
| Storage | Vercel Blob for contact messages and the guestbook (local JSON files in development) |
| Analytics | Vercel Web Analytics, added to every page at build time on Vercel only |
| Link previews | Open Graph and X card tags, with cards designed in HTML and rendered by `scripts/og/render.mjs` |
| Hosting | Vercel, deployed automatically from `main` |

### API

| Route | What it does |
| --- | --- |
| `POST /api/chat` | Scout's answer to a question, or a lockout |
| `POST /api/contact` | Emails the message and stores a copy |
| `GET` / `POST /api/guestbook` | Reads and signs the guestbook |
| `POST /api/speak` | Optional voice for Scout through any TTS service you point it at |

## Project structure

```text
.
├── site/                    The website: every page, style, script and asset
│   ├── index.html           Home
│   ├── about/  playground/  Other pages
│   ├── work/<slug>/         The four case studies
│   ├── play/<game>/         Last Bench, Air draw, Knight, Task board
│   ├── _astro/              Scripts and styles (TabAnim.v1.js, Scout's widget, …)
│   ├── assets/              Images, project screenshots and reels
│   │   └── og/              Link preview cards (home and one per case study)
│   ├── cv/                  Counts the visit, then opens the CV PDF
│   ├── sitemap.xml  robots.txt  favicon.svg
│   └── Prithwiraj-Mukherjee-CV.pdf
├── api/                     Vercel Functions (chat, contact, guestbook, speak, 404)
├── lib/
│   ├── core.ts              Shared logic: validation, storage, email
│   ├── scout.ts             Everything Scout knows
│   ├── guard.ts             Lockdown rules
│   └── vercel.ts            Blob storage helpers
├── server/index.ts          Express server for local development
├── netlify/functions/       The same API for Netlify
├── games/last-bench/        Source for the pen-fight game
├── scripts/
│   ├── case-studies/        Generator for the case-study pages
│   ├── build-netlify.mjs    Copies site/ into the deploy folder, adds analytics on Vercel
│   ├── og/                  Link preview designs and their renderer
│   ├── cv/                  The one-page CV design and its PDF renderer
│   └── verify-site.mjs      Playwright check of every page on desktop and mobile
├── docs/readme/             Images for this README
└── vercel.json              Build, headers and routing
```

## Run it locally

You need Node 22 and [pnpm](https://pnpm.io).

```bash
pnpm install
```

```bash
pnpm dev
```

The site opens at http://localhost:3000 and reloads when the server code
changes. Without any environment variables everything works except the email:
contact messages are saved to `data/contact.jsonl` instead.

For a production build:

```bash
pnpm build && pnpm start
```

Other scripts:

| Command | What it does |
| --- | --- |
| `pnpm check` | Type-checks the server, functions and shared code |
| `pnpm test:e2e` | Opens every page at 1440 px and 390 px and fails on any missing file or script error (run it while the server is up) |
| `pnpm build:game` | Rebuilds Last Bench into `site/play/pen-fight/` |

## Environment variables

All of them are optional.

| Variable | What it's for |
| --- | --- |
| `RESEND_API_KEY` | Sends each contact message by email. Without it, messages are only stored |
| `CONTACT_EMAIL_TO` | The inbox that receives them (defaults to mine) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob storage for messages and the guestbook (Vercel sets this when a Blob store is connected) |
| `CONTACT_WEBHOOK_URL` | Also forwards every message to this URL |
| `TTS_ENDPOINT`, `TTS_API_KEY` | A voice for Scout. The endpoint must return `{ audio: base64, marks: [{ t, w }] }` |
| `PORT`, `DATA_DIR`, `SITE_DIR` | Local server settings (`3000`, `data/`, `site/`) |

Keep keys in the Vercel dashboard or a local `.env` file, never in the repo.

## Deploying

Pushing to `main` deploys to Vercel. `vercel.json` runs
`node scripts/build-netlify.mjs`, serves `dist-netlify/`, turns every file in
`api/` into a function and sends unknown paths to the custom 404 page. On
Vercel (`VERCEL` is set) the build also adds the Web Analytics snippet to every
page; Web Analytics itself is switched on in the project's Analytics tab.

`netlify.toml` and `netlify/functions/` make the same site deployable on
Netlify.

## Editing the case studies

Each case study's words, images and tour steps live in one Python file in
`scripts/case-studies/` (`p_dropdial.py`, `p_dapperden.py`, `p_traackly.py`,
`p_svaagat.py`). After editing, rebuild all four so the "Next case study" links
stay in sync:

```bash
cd scripts/case-studies && python3 casegen.py p_dropdial p_dapperden p_traackly p_svaagat
```

More detail in [`scripts/case-studies/README.md`](scripts/case-studies/README.md).

## Updating the link previews

Each card is an HTML page in `scripts/og/` (`home.html`, `dropdial.html`,
`dapperden.html`, `traackly.html`, `svaagat.html`) that uses the site's own
fonts and images. Edit one, then render it to `site/assets/og/`:

```bash
node scripts/og/render.mjs
```

Pass a name to render just one, such as `node scripts/og/render.mjs dropdial`.
LinkedIn keeps the first preview it saw for a link; paste the URL into
[Post Inspector](https://www.linkedin.com/post-inspector/) to refresh it.

## Updating the CV

The CV's design and words live in `scripts/cv/cv.html`, with its photo
and QR code next to it ([what it looks like](#the-one-page-cv)). Edit `scripts/cv/cv.html`, then print it to `site/Prithwiraj-Mukherjee-CV.pdf`:

```bash
node scripts/cv/render.mjs
```

The script stops with an error if the content no longer fits on one page.

<div align="center">
<br>

**Hiring a brand marketer from January 2027?**
[Say hello](https://prithwirajmukherjee.vercel.app) ·
[LinkedIn](https://www.linkedin.com/in/prithwirajmukherjee38) ·
[CV](https://prithwirajmukherjee.vercel.app/cv)

</div>
