// Scout: the portfolio's chat assistant, answering without any AI service.
//
// Every answer below is written from what the portfolio itself says (home,
// journey, the four case studies, the playground and the about page). Scout
// matches the visitor's question against these topics and replies with the
// closest one, so it can never invent facts. Anything outside the portfolio
// gets a polite "I only know about…" and a pointer to the Contact form.
//
// Reply formatting understood by the chat widget:
//   **bold**, "- " list lines, bare /paths become links, and a trailing
//   [[open:slug]] opens that case study.

import type { ChatTurn } from "./core.js";

const LINKEDIN = "linkedin.com/in/prithwirajmukherjee38";
const EMAIL = "prithwirajmukherjee15@gmail.com";
const INSTAGRAM = "instagram.com/_prithwirajm";

type Topic = {
  id: string;
  /** Patterns tested against the normalised question; each hit adds its weight. */
  keys: [RegExp, number][];
  answer: string | string[];
  /** Said when the visitor asks for more on the same topic. */
  more?: string;
  /** Case study slug, for "open it" requests. */
  open?: string;
};

const PROJECTS: Record<string, { name: string; short: string }> = {
  dropdial: {
    name: "DropDial",
    short:
      "**DropDial**: a free, open-source file converter. Drag a file, press Shift, and a glass dial opens at the cursor; drop it on a slice to convert. 140+ file types, nothing uploaded. /work/dropdial",
  },
  dapperden: {
    name: "Dapper Den",
    short:
      "**Dapper Den**: a CRO audit of a real Indian streetwear store, rebuilt as a working shop that answers shipping, COD, fit and returns doubts right where they come up. /work/dapperden",
  },
  traackly: {
    name: "Traackly",
    short:
      "**Traackly**: a request tracker for manufacturers, born from a real railway order built to an outdated spec. Once a request is approved, any edit has to be acknowledged before work goes on. /work/traackly",
  },
  svaagat: {
    name: "Svaagat Travels",
    short:
      "**Svaagat Travels**: a premium travel portal with holidays, luxury hotels, flights and forex behind one search and one account, plus a full go-to-market teardown. /work/svaagat",
  },
};

const TOPICS: Topic[] = [
  {
    id: "greet",
    keys: [[/^(hi+|hey+|hello+|hiya|yo|sup|namaste|bonjour|salut|hola|good (morning|afternoon|evening)|greetings)\b/, 3]],
    answer: [
      "Hi! I'm Scout. I know Prithwiraj's portfolio inside out: his background, his four case studies, the playground and how to reach him. What would you like to know?",
      "Hey there! Ask me anything about Prithwiraj: who he is, what he's built, or what's in the playground.",
    ],
  },
  {
    id: "thanks",
    keys: [[/\b(thanks|thank you|thx|ty|cheers|appreciate it|merci)\b/, 3]],
    answer: [
      "Happy to help! Anything else about his work or the playground?",
      "Any time. If you'd like to talk to Prithwiraj himself, the Contact button is the quickest way.",
    ],
  },
  {
    id: "bye",
    keys: [[/\b(bye|goodbye|see you|see ya|later|cya|au revoir)\b/, 3]],
    answer: "Bye for now! If something comes to mind later, I'll be right here in the corner.",
  },
  {
    id: "scout",
    keys: [
      [/\bwho are you\b|\bwhat are you\b|\byour name\b|\bare you (an? )?(ai|bot|robot|human|real|chatgpt|gpt|llm)\b|\bwhat can you do\b|\bhow do you work\b|\bscout\b/, 4],
    ],
    answer:
      "I'm **Scout**, the guide for this portfolio. I don't browse the web or make things up: I answer from what's on these pages.\n\nYou can ask me about:\n- Prithwiraj's background, education and experience\n- His case studies: DropDial, Dapper Den, Traackly and Svaagat Travels\n- The playground: Last Bench, Air draw, The Knight & the Princess and Task board\n- What he's looking for and how to reach him",
  },
  {
    id: "about",
    keys: [
      [/\bwho is (he|prithwiraj|this|the owner)\b|\babout (him|prithwiraj)\b|\btell me about (him|prithwiraj|yourself)\b|\bintroduc/, 4],
      [/\bbackground\b|\bbio\b|\bsummary\b|\boverview\b|\bprofile\b/, 3],
      [/\bprithwiraj\b|\bmukherjee\b/, 1],
    ],
    answer:
      "**Prithwiraj Mukherjee** is a brand marketer, most recently a Brand Marketing Intern at **Sweat Supply**, a D2C streetwear brand.\n\nHe studied English Literature at Sister Nivedita University, worked in retail at Decathlon and in client operations at National Carbon Brush Products, and is now doing a Master in Management (Marketing & Retailing, CX) at **ESSCA** in France.\n\nHe's based in Angers, France, and open to work in **brand marketing and retail CX**. Want his full journey, or a look at his projects?",
    more:
      "On the side he runs self-initiated projects, built with AI coding tools that he directs:\n- **DropDial**: an open-source file converter he took from product to launch\n- **Dapper Den**: a conversion audit and rebuild of a streetwear store\n- **Traackly**: a request tracker for manufacturers\n- **Svaagat Travels**: a travel portal with a full go-to-market plan\n\nAsk about any of them for the details.",
  },
  {
    id: "journey",
    keys: [
      [/\b(experience|career|journey|timeline|history|work history|path)\b/, 3],
      [/\b(jobs?|worked|previous(ly)?|past roles?|internships?|employment)\b/, 3],
    ],
    answer:
      "Here's his journey so far:\n- **2021–24**: BA English Literature, Sister Nivedita University (editorial committee, papers on popular culture)\n- **2022**: Omnichannel Sales Advisor, summer internship at **Decathlon**, covering the in-store and digital customer experience\n- **2024–25**: Client Operations Associate at **National Carbon Brush Products**, onboarding new clients from first call to paperwork\n- **2025–27**: Master in Management, Marketing & Retailing (CX), Programme Grande École, **ESSCA**, France\n- **2026**: Brand Marketing Intern at **Sweat Supply**, D2C streetwear, remote alongside the master's\n- **Now**: open to work in brand marketing and retail CX",
    more:
      "Ask me about any step: Sweat Supply, Decathlon, National Carbon Brush Products, or his degrees. Or see how that experience shows up in his case studies.",
  },
  {
    id: "education",
    keys: [
      [/\b(educat\w*|study|studied|studies|studying|degree|universit\w*|college|school|master'?s?|mim|bachelor'?s?|ba|grande [ée]cole|academ\w*|qualif\w*)\b/, 3],
      [/\bessca\b|\bsister nivedita\b|\bsnu\b|\bliterature\b/, 4],
    ],
    answer:
      "Two degrees:\n- **Master in Management, Marketing & Retailing (CX)**, Programme Grande École at **ESSCA**, France (2025–27)\n- **BA English Literature**, Sister Nivedita University (2021–24), where he sat on the editorial committee and wrote papers on popular culture",
  },
  {
    id: "sweat",
    keys: [[/\bsweat\s?supply\b|\bstreetwear brand\b|\bcurrent(ly)? (role|job|work)\b|\bwhere does he work\b|\blatest (role|job)\b/, 5]],
    answer:
      "His most recent role is **Brand Marketing Intern at Sweat Supply**, a D2C streetwear brand. It's a remote role he did in 2026, alongside his master's at ESSCA.",
  },
  {
    id: "decathlon",
    keys: [[/\bdecathlon\b|\bretail (job|experience)\b|\bsales advisor\b/, 5]],
    answer:
      "In 2022 he did a summer internship at **Decathlon** as an **Omnichannel Sales Advisor**, working on the customer experience both in store and online.",
  },
  {
    id: "ncbp",
    keys: [[/\bnational carbon\b|\bcarbon brush\b|\bncbp\b|\bclient op(eration)?s\b|\bmanufactur\w* (job|role|experience)\b/, 5]],
    answer:
      "From 2024 to 2025 he was a **Client Operations Associate at National Carbon Brush Products**, onboarding new clients from the first call to the paperwork.\n\nThat job is where **Traackly** came from: a railway order there was built to an outdated spec, and Traackly is his answer to that problem.",
    open: "traackly",
  },
  {
    id: "hire",
    keys: [
      [/\b(hir(e|ing)|available|availability|open to (work|roles|opportunit\w*)|looking for|job search|seeking|recruit\w*|opportunit\w*|vacanc\w*|full.?time|freelance)\b/, 4],
      [/\bwhat (kind of |type of )?(role|job|position)s?\b/, 4],
    ],
    answer:
      "Yes, he's **open to work** in **brand marketing and retail CX**. He's based in Angers, France, finishing his Master in Management at ESSCA (2025–27).\n\nThe best way to start a conversation is email (" + EMAIL + "), the **Contact** button on this site, or LinkedIn: " + LINKEDIN,
  },
  {
    id: "location",
    keys: [
      [/\bwhere (is|does|do|did) (he|prithwiraj|you)\b|\b(based|located|location|relocat\w*|time ?zone)\b|\bhe (lives?|stays?)\b/, 4],
      [/\bangers\b/, 4],
    ],
    answer:
      "He's based in **Angers, France**, where he's studying at ESSCA. His Sweat Supply internship was remote.",
  },
  {
    id: "contact",
    keys: [
      [/\b(contact|reach|email|e-mail|mail|message|get in touch|talk to|connect|call|phone|number|whatsapp|dm)\b/, 4],
      [/\blinkedin\b|\bsocials?\b|\binstagram\b|\btwitter\b/, 4],
    ],
    answer:
      "Here's how to reach him:\n- Email: " + EMAIL + "\n- The **Contact** button on any page sends him a message directly\n- LinkedIn: " + LINKEDIN + "\n- Instagram: " + INSTAGRAM + "\n\nMedium and X are coming soon.",
  },
  {
    id: "skills",
    keys: [
      [/\b(skills?|strengths?|capable|capabilit\w*|good at|expertise|speciali[sz]\w*|what can he do|what does he do|superpower|offer)\b/, 4],
      [/\b(tools|stack|software)\b/, 2],
    ],
    answer:
      "Going by his roles on the case studies, his strengths are:\n- **Brand and product marketing**: positioning, messaging, launch copy and websites (DropDial, Traackly)\n- **Growth and conversion**: CRO audits, launch campaigns, reels, lifecycle email and measurement plans (Dapper Den)\n- **Go-to-market**: ICP, funnels, competitor benchmarks, 90-day launch plans and OKRs (Svaagat Travels)\n- **Product thinking**: PRDs, customer research and turning a real problem into a product (Traackly)\n- **Customer experience**: retail at Decathlon and client onboarding at National Carbon Brush Products\n\nHe also builds working prototypes by directing AI coding tools.",
  },
  {
    id: "ai",
    keys: [
      [/\b(code|coding|coder|developer|program\w*|engineer\w*|technical|build (them|it|these)|built (them|it|these)|how (did|does) he (build|make))\b/, 3],
      [/\b(ai|claude|chatgpt|vibe.?cod\w*|no.?code)\b/, 3],
    ],
    answer:
      "He isn't a developer by title. All four case studies were self-initiated in 2026 and **built with AI coding tools that he directed**. He owned the product and marketing side: what to build, for whom, how to position it and how to launch it.\n\nTraackly, for example, was built with Claude Code on Go, React, MongoDB and WebSockets.",
  },
  {
    id: "work",
    keys: [
      [/\b(projects?|work|portfolio|case stud\w*|case|built|made|showcase|examples?)\b/, 2],
      [/\ball (his )?(projects|work)\b|\bwhat has he (built|made|done)\b|\bbest (project|work)\b/, 3],
    ],
    answer:
      "Four self-initiated case studies from 2026:\n- " +
      PROJECTS.dropdial.short +
      "\n- " +
      PROJECTS.dapperden.short +
      "\n- " +
      PROJECTS.traackly.short +
      "\n- " +
      PROJECTS.svaagat.short +
      "\n\nAsk about any of them, or say \"open DropDial\" and I'll take you there.",
  },
  {
    id: "dropdial",
    open: "dropdial",
    keys: [[/\bdrop ?dial\b|\bfile convert\w*\b|\bconverter\b/, 6]],
    answer:
      "**DropDial** is a free, open-source (MIT) file converter. Drag a file, press Shift, and a glass dial opens at the cursor. Drop it on a slice and it converts.\n- 140+ file types on Windows, macOS and Linux, and nothing is uploaded\n- 11 languages, 302 automated tests, releases 1.0 to 1.2\n- Built in Python/Qt with FFmpeg bundled\n\n**His role**: product, positioning, the website, launch copy, localisation and the open-source release. Site: dropdial-app.netlify.app\n\nFull case study: /work/dropdial",
    more:
      "The case study (a 7-minute read) covers how he shaped the idea, positioned it and launched it as open source. Say \"open DropDial\" and I'll take you there.",
  },
  {
    id: "dapperden",
    open: "dapperden",
    keys: [[/\bdapper ?den\b|\bdapper\b|\bcro\b|\bconversion\b|\be-?commerce\b|\bonline store\b|\bshop\b/, 6]],
    answer:
      "**Dapper Den** started as a CRO audit of a real Indian streetwear store, rebuilt as a working shop that answers shipping, COD, fit and returns doubts right where they come up.\n- 115 products, 6 fandom collections, a UPI-first 3-step checkout\n- A ₹1 lakh \"Friday Drop\" launch campaign with 4 reels, lifecycle email and a measurement plan\n- Six AI-simulated shoppers found 28 issues, and 26 were fixed\n- Built with React/Tailwind/Framer on Netlify and FastAPI/MongoDB on Render, with Resend for email\n\n**His role**: growth and conversion marketing.\n\nFull case study: /work/dapperden",
    more:
      "The case study is an 8-minute read covering the audit, the rebuild and the launch campaign. Say \"open Dapper Den\" and I'll take you there.",
  },
  {
    id: "traackly",
    open: "traackly",
    keys: [[/\btra+ckly\b|\brequest tracker\b|\bmanufactur\w*\b|\brailway\b|\bkiosk\b/, 6]],
    answer:
      "**Traackly** is a request tracker for manufacturers. It came from a real railway order that was built to an outdated spec at the manufacturer where he worked in client operations.\n- One rule, enforced on the server: if a request is edited after approval, the edit must be acknowledged before work continues\n- Floor kiosks and a permanent change log\n- Research with 70 AI-simulated manufacturers (53 Indian SMBs and 17 abroad): 30 of the 53 said they'd pilot it\n- Deliverables: PRD, positioning, GTM and brand, built with Claude Code on Go/React/MongoDB/WebSockets\n\n**His role**: product and product marketing.\n\nFull case study: /work/traackly",
    more:
      "The case study is an 8-minute read covering the original problem, the research and the go-to-market plan. Say \"open Traackly\" and I'll take you there.",
  },
  {
    id: "svaagat",
    open: "svaagat",
    keys: [[/\bsva+gat\b|\bswagat\b|\btravel\w*\b|\bholiday\w*\b|\bhotels?\b|\bflights?\b|\bforex\b|\bgtm\b|\bgo.to.market\b/, 6]],
    answer:
      "**Svaagat Travels** is a premium travel portal: holidays, luxury hotels, flights and forex behind one search and one account, with EDGE loyalty points.\n- 16 packages, 19 hotels, and Value/Deluxe/Luxury tiers\n- Stripe test checkout, built in React 19/Tailwind with FastAPI/MongoDB\n- A GTM teardown: positioning, ICP, a modelled 7-stage funnel, a benchmark against MakeMyTrip, Cleartrip and Booking.com, a 90-day launch plan and a Q1 OKR tree\n\nIt's a prototype with demo data. **His role**: product marketing and GTM.\n\nFull case study: /work/svaagat",
    more:
      "The case study is a 7-minute read covering the product and the full go-to-market plan. Say \"open Svaagat\" and I'll take you there.",
  },
  {
    id: "playground",
    keys: [
      [/\bplay ?ground\b|\bgames?\b|\bexperiments?\b|\bside projects?\b|\bfun\b|\btoys?\b|\bplay\b/, 4],
    ],
    answer:
      "The playground has four things to try:\n- **Last Bench**: the school-desk pen fight in 3D. Flick your pen, knock theirs off the desk. /play/pen-fight/\n- **Air draw**: write in the air with one finger while your webcam tracks your hand. /play/air-draw/\n- **The Knight & the Princess**: a small 3D adventure with a sword, a bow and a horse you can whistle for. /play/knight/\n- **Task board**: sticky-note tasks with reminders, a focus timer and offline support. /play/task-board/\n\nAll of them are at /playground",
  },
  {
    id: "lastbench",
    keys: [[/\blast ?bench\b|\bpen ?fight\w*\b|\bpens?\b|\bflick\b/, 6]],
    answer:
      "**Last Bench** is the school-desk pen fight, rebuilt in 3D. Flick your pen, knock theirs off the desk and keep yours on. Each pen is built from its real parts, so a heavy cap or a rubber grip changes how it slides and rolls.\n\nPlay it: /play/pen-fight/",
  },
  {
    id: "airdraw",
    keys: [[/\bair ?draw\w*\b|\bhand tracking\b|\bwebcam\b|\bdraw\w*\b|\bguest ?book\b/, 6]],
    answer:
      "**Air draw** lets you write in the air with one finger. Your webcam tracks your hand right in the browser:\n- Point to draw, sweep a palm to erase, pinch to move a line\n- Record a clip, try different brushes, mirror mode and two air games\n- Sign the guestbook in the air\n\nNo camera? You can draw with the mouse. Try it: /play/air-draw/",
  },
  {
    id: "knight",
    keys: [[/\bknight\b|\bprincess\b|\bwyrm\b|\bdragon\b|\bcastle\b|\badventure\b|\bthree\.?js\b|\b3d game\b/, 6]],
    answer:
      "**The Knight & the Princess** is a small 3D adventure in the browser: a silver knight, a stolen princess and a wyrm on the castle. You get a sword, a bow and a horse you can whistle for. It's best with a keyboard and mouse.\n\nPlay it: /play/knight/",
  },
  {
    id: "taskboard",
    keys: [[/\btask ?board\b|\bsticky\b|\bto.?do\b|\btasks?\b|\bnotes?\b|\breminders?\b|\bpomodoro\b|\bfocus timer\b/, 6]],
    answer:
      "**Task board** turns tasks into sticky notes. Pin them, drag them and complete them, on a board, in columns or as a list.\n- Checklists, due dates, reminders and repeats\n- Say a note out loud, or run a focus timer on it\n- Add notes to your calendar, float them over your other apps, or email and share them\n- It installs as an app and works offline\n\nOpen it: /play/task-board/",
  },
  {
    id: "resume",
    keys: [[/\b(cv|resume|résumé|curriculum)\b/, 5]],
    answer:
      "There's no résumé download on the site yet. To get his CV, email him at " + EMAIL + ", or use the **Contact** button or LinkedIn: " +
      LINKEDIN +
      "\n\nIn the meantime, I can walk you through his journey: just ask about his experience or education.",
  },
  {
    id: "site",
    keys: [[/\b(this|the) (site|website|portfolio)\b.*\b(made|built|design\w*|created)\b|\bwho (made|built|designed) (this|the site|the website)\b|\bclone\b/, 5]],
    answer:
      "Prithwiraj put this portfolio together. Its layout is adapted from an existing designer's portfolio, which is why the footer marks it as an unofficial clone. The work, the playground and everything I know are his own.",
  },
  {
    id: "personal",
    keys: [
      [/\b(hobb\w*|interests?|free time|passion\w*|personal|fun fact|likes?|favou?rite|age|old is he|married|family)\b/, 3],
    ],
    answer:
      "The About page is still being written (\"Good stories take time\"), so I don't have personal details to share yet. One thing is clear from his background: he studied literature and wrote papers on popular culture, and his projects lean towards streetwear, travel and playful web toys.\n\nFor anything more personal, ask him directly with the Contact button.",
  },
];

const BY_ID = new Map(TOPICS.map((t) => [t.id, t]));

const FALLBACK = [
  "I only know what's on this portfolio, so I can't help with that one. I can tell you about Prithwiraj's background, his case studies (DropDial, Dapper Den, Traackly, Svaagat Travels), the playground, or how to reach him.",
  "That's outside what I know. I stick to Prithwiraj's portfolio. Try asking about his experience, one of his projects, or the playground games.",
];

const NAME_FIXES: [string, string][] = [
  ["dropdial", "dropdial"],
  ["traackly", "traackly"],
  ["svaagat", "svaagat"],
  ["dapper", "dapper"],
  ["prithwiraj", "prithwiraj"],
  ["playground", "playground"],
];

/** Lower-cases, strips punctuation and fixes near-misses of the key names. */
export function normalise(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9₹&'\s.-]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      const bare = w.replace(/^[.'-]+|[.'-]+$/g, "");
      if (bare.length < 5) return bare;
      for (const [target] of NAME_FIXES) {
        if (bare !== target && editDistance(bare, target) <= (target.length > 7 ? 2 : 1)) return target;
      }
      return bare;
    });
  return words.join(" ");
}

function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

function score(q: string): { id: string; score: number }[] {
  return TOPICS.map((t) => ({
    id: t.id,
    score: t.keys.reduce((sum, [re, w]) => sum + (re.test(q) ? w : 0), 0),
  }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
}

const PROJECT_IDS = ["dropdial", "dapperden", "traackly", "svaagat"];
const FOLLOW_UP = /^(more|tell me more|go on|continue|and|and\?|what else|anything else|details?|more details|elaborate|explain|ok+|okay|cool|nice|interesting|wow|really|yes|yeah|yep|sure|please)\b|\b(it|that|this( one| project)?|its|his role|the results?|the numbers)\b/;
const OPEN = /\b(open|show me|take me|go to|navigate|launch|visit|view|see)\b/;

function pick(list: string | string[], seed: number): string {
  return Array.isArray(list) ? list[seed % list.length] : list;
}

/** Finds the most recent topic the conversation was about, for follow-ups. */
function lastTopic(history: ChatTurn[]): Topic | null {
  for (let i = history.length - 1; i >= 0; i--) {
    const turn = history[i];
    if (turn.role !== "user") continue;
    const best = score(normalise(turn.content))[0];
    if (best && !["greet", "thanks", "bye"].includes(best.id)) return BY_ID.get(best.id) ?? null;
  }
  return null;
}

/** Answers the last user turn from the portfolio knowledge base. */
export function scoutReply(messages: ChatTurn[]): string {
  const question = messages[messages.length - 1]?.content ?? "";
  const q = normalise(question);
  const seed = messages.length;
  const ranked = score(q);
  const wantsOpen = OPEN.test(q);

  // Several projects named at once: answer with a short line for each.
  const projects = ranked.filter((r) => PROJECT_IDS.includes(r.id) && r.score >= 6);
  if (projects.length > 1) {
    const lines = projects.map((p) => "- " + PROJECTS[p.id].short).join("\n");
    return "Here's each one in short:\n" + lines + "\n\nAsk about any of them for the full story.";
  }

  let topic = ranked[0] ? BY_ID.get(ranked[0].id)! : null;
  const earlier = lastTopic(messages.slice(0, -1));

  // A short follow-up ("tell me more", "open it", "what was his role") with
  // nothing specific in it continues the previous topic.
  const vague = !topic || (ranked[0].score < 4 && FOLLOW_UP.test(q));
  if (vague && earlier && (FOLLOW_UP.test(q) || wantsOpen)) {
    if (wantsOpen && earlier.open) {
      return `Opening the ${PROJECTS[earlier.open].name} case study for you. [[open:${earlier.open}]]`;
    }
    if (/\bhis role\b|\brole\b/.test(q) && earlier.open) return pick(earlier.answer, seed);
    return earlier.more ?? pick(earlier.answer, seed);
  }

  if (!topic) return pick(FALLBACK, seed);

  if (wantsOpen && topic.open && PROJECT_IDS.includes(topic.id)) {
    return `Opening the ${PROJECTS[topic.open].name} case study for you. [[open:${topic.open}]]`;
  }

  // Greetings that also ask something ("hi, who is he?") answer the question.
  if (topic.id === "greet" && ranked[1] && ranked[1].score >= 3) topic = BY_ID.get(ranked[1].id)!;

  return pick(topic.answer, seed);
}

/** Splits a reply into small chunks so the widget can stream it like typing. */
export function chunks(text: string): string[] {
  return text.match(/\S+\s*|\s+/g) ?? [text];
}

/**
 * The reply as the `data: {"text": …}` server-sent events the chat widget
 * reads, ending with `data: [DONE]`. A short pause between words makes it
 * read like typing.
 */
export function scoutStream(messages: ChatTurn[], delayMs = 18): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const parts = chunks(scoutReply(messages));
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      // Group a few words per event to keep the stream light.
      for (let i = 0; i < parts.length; i += 3) {
        const text = parts.slice(i, i + 3).join("");
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
        if (delayMs) await new Promise((r) => setTimeout(r, delayMs));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
}

export const SSE_HEADERS = { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform" };
