// Every fact here comes from the project's repository or its measured results.
// When a number changes, change it here: the home page and the case study both read it.

export type Shot = { src: string; alt: string; w: number; h: number };
export type Stage = { title: string; body: string; tech: string[] };
export type Metric = { value: string; label: string; note?: string };
export type Decision = { title: string; body: string };
export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  color: string;
  status: "Live" | "In progress" | "Code only" | "Private code";
  featured: boolean;
  summary: string[];
  built: string[];
  decisions: Decision[];
  metrics: Metric[];
  stack: string[];
  links: Link[];
  shots: Shot[];
  note?: string;
  /** A drawn diagram, shown where a project without screenshots would show one. */
  diagram?: "scribe";
  /** Screens described in words, for work whose product can't be shown. */
  walkthrough?: { title: string; intro: string; stages: Stage[] };
};

export const projects: Project[] = [
  {
    // Internship work. The product and code are private, so there are no screenshots: every detail below
    // was checked against the repository as of my last commit (27 Jun 2025).
    slug: "healvance-scribe-ai",
    name: "HealVance Scribe AI",
    kicker: "Internship · Apr – Jun 2025",
    tagline: "An AI scribe for doctors: a consultation recording and a prescription go in, and a structured FHIR report comes out for the doctor to verify.",
    color: "#22c1d6",
    status: "Private code",
    featured: true,
    summary: [
      "HealVance Scribe AI is an AI medical scribe from an early-stage health startup. After a consultation, the doctor uploads the recording and the prescription. Speech recognition, OCR and an LLM turn them into a structured FHIR report, which the doctor edits and signs off before it joins the patient's record and the assistant's search index.",
      "I was a full-stack intern on a team of two developers; a third joined in June to handle deployment. I built the backend, the pipeline from upload to verified report, the clinical assistant, the doctor and admin sign-up flows, and the React screens that use them.",
    ],
    built: [
      "A Flask API on MongoDB with 22 endpoints, every route the backend had when I left: accounts, report processing, verification and chat.",
      "The pipeline from upload to verified report: S3 storage, Whisper transcription through Deepgram, PaddleOCR, and an LLM that writes FHIR documents.",
      "The verification gate and the vector index: doctor sign-off, all-MiniLM-L6-v2 embeddings and Milvus.",
      "The clinical assistant: retrieval filtered to one patient's verified reports, with the recent conversation as context.",
      "Accounts and access: scrypt-hashed passwords, JWT sessions for doctors and patients, doctor approval and a Next.js admin console.",
      "The React side: the patient session and dashboard, the report review and edit screen, the FHIR report renderer on the timeline, and the RxDB import that keeps each record in the browser.",
    ],
    decisions: [
      {
        title: "Verify before the assistant can see it",
        body: "A generated report stays unverified until the doctor approves it, and only then is it embedded into Milvus, so the assistant answers from what a doctor has checked, never from a raw draft. The first version embedded reports straight after processing; I moved that behind verification on 19 May.",
      },
      {
        title: "Retrieval scoped to one patient",
        body: "Every vector carries its patient's ID and every search filters on it, so a question about one patient is only ever answered from that patient's notes.",
      },
      {
        title: "Reports in FHIR, not free text",
        body: "The LLM fills a FHIR DocumentReference in JSON mode, so a generated report has the same shape as the hospital records the app already shows, and sits on the same timeline.",
      },
      {
        title: "A person approves every doctor",
        body: "In a medical app anyone can claim to be a doctor, so a new account stays locked until an admin approves it in a separate console.",
      },
      {
        title: "Load the OCR model once",
        body: "PaddleOCR's models are slow to load, so the engine is created once per server process and reused for every prescription, instead of being rebuilt on each request.",
      },
      {
        title: "Fetch once, then read locally",
        body: "The doctor's records are imported into the browser's RxDB database the first time and kept there, so a reload reads them locally instead of calling the API again.",
      },
    ],
    metrics: [
      { value: "22", label: "API endpoints, every route in the backend when I left" },
      { value: "87%", label: "of the backend's code written by me", note: "Counted by line from the git history on my last day." },
      { value: "35 of 57", label: "commits during my internship", note: "April to June 2025, not counting merges." },
    ],
    stack: ["Flask", "MongoDB", "React", "RxDB", "Next.js", "Whisper (Deepgram)", "PaddleOCR", "Azure OpenAI", "Sentence Transformers", "Milvus", "FHIR", "AWS S3", "JWT"],
    links: [],
    shots: [],
    note: "The product and its code are private, so this page has no screenshots and no code: the walkthrough describes each screen and what runs underneath it. The patient timeline and the hospital-record connectors came from the codebase the team started from; everything under What I built is what I added. I'm happy to go into the details in an interview.",
    diagram: "scribe",
    walkthrough: {
      title: "Inside the product",
      intro: "Every screen a doctor moves through, and what runs underneath it.",
      stages: [
        {
          title: "Sign-up, with a human in the loop",
          body: "A doctor signs up with their doctor ID and details. The API stores the account in MongoDB with the password hashed with scrypt and the account locked. Until an admin approves it, login returns 403 and the screen says the account is still pending, instead of failing silently.",
          tech: ["Flask", "MongoDB", "scrypt", "403 until approved"],
        },
        {
          title: "An admin console that decides who gets in",
          body: "Approvals happen in a separate Next.js app that lists pending doctors and approves each one with a single API call. Creating an admin account needs a server-side secret token, and admin sessions are JWTs carried in cookies, which the console validates against the API.",
          tech: ["Next.js", "JWT in cookies", "secret-token sign-up"],
        },
        {
          title: "A patient record that lives in the browser",
          body: "On an 8-hour session, the doctor opens a patient by ID and name, which issues a separate patient token that expires after an hour. The first time, the app pulls the doctor's records from the API and imports them into the browser's RxDB database; from then on the dashboard, timeline and reports read locally, so a reload doesn't wait on the network.",
          tech: ["React", "RxDB", "8-hour and 1-hour JWTs"],
        },
        {
          title: "One consultation, two files",
          body: "On the Reports page, each consultation is an entry with two inputs: the recorded conversation (MP3, M4A, WAV or MP4) and a photo or scan of the prescription. Both are type-checked, given random UUID names and stored in S3 under separate audio and prescription prefixes before any model runs.",
          tech: ["AWS S3", "UUID keys", "type checks"],
        },
        {
          title: "From voice and paper to FHIR",
          body: "Whisper large, through Deepgram, transcribes the recording straight from S3 with punctuation and smart formatting. PaddleOCR reads the prescription, with text-angle classification for tilted photos, on an engine loaded once per server process. An LLM in JSON mode then fuses transcript and prescription into a FHIR DocumentReference with 17 clinical sections, from chief complaint and vitals to assessment and plan, with medications as MedicationStatement and problems as Condition resources.",
          tech: ["Whisper large · Deepgram", "PaddleOCR", "Azure OpenAI · JSON mode", "FHIR DocumentReference"],
        },
        {
          title: "The doctor signs off, and only then can the assistant use it",
          body: "Every draft is saved as unverified and opens in a review screen where each section reads as plain text and turns into an editor in place. Verifying is the only way into the assistant's search index: the report is embedded with all-MiniLM-L6-v2 as a normalised 384-dimension vector and written to Milvus, and if a doctor edits a report after verifying it, the new text is embedded again.",
          tech: ["review and edit", "all-MiniLM-L6-v2", "Milvus"],
        },
        {
          title: "Ask the record",
          body: "In the assistant, the doctor asks about the patient in plain English. The question is embedded the same way and searched in Milvus over an IVF_FLAT index, filtered to that patient, so only their notes can reach the prompt. The top five matches and the last five messages go to the LLM, which answers from records a doctor has already signed off.",
          tech: ["RAG", "Milvus · IVF_FLAT", "per-patient filter", "top 5 matches + last 5 messages"],
        },
      ],
    },
  },
  {
    slug: "treeify",
    name: "Treeify",
    kicker: "Co-founder",
    tagline: "Family trees that relatives build together, privately, with nobody able to quietly rewrite history.",
    color: "#f97316",
    status: "Live",
    featured: true,
    summary: [
      "Treeify is a collaborative family-tree platform I co-founded. Each family builds one shared tree inside a private room, with roles and an approval step for every change to who is related to whom.",
      "It grew out of FamiLink, my earlier version, and is in testing before launch.",
    ],
    built: [
      "A Neo4j graph model: people are nodes, family links are edges, with validation for ages, cycles and duplicates.",
      "Automatic inference of siblings, co-parents and step-relations from the links people add.",
      "A Fastify 5 + TypeScript API that verifies Supabase JWTs locally against Supabase's public keys, then checks the caller's role in that tree.",
      "Per-tree roles (admin, member, viewer): members propose relationships, admins approve them.",
      "Profiles for relatives without an account, claimable later with admin approval, plus per-field privacy and duplicate merging.",
      "An interactive generational tree with zoom, pan and PNG/PDF export, a family wall for stories and photos, and 5 languages.",
      "Live notifications over server-sent events, an append-only activity log, and a 30-day trash with a retention job.",
    ],
    decisions: [
      { title: "A graph database for a graph problem", body: "People are nodes and family links are edges in Neo4j, so checks like cycles and inferences like siblings or step-relations run as graph queries." },
      { title: "Approval before change", body: "Members propose and admins approve, so a family's history can't be edited quietly by one person." },
      { title: "Tokens checked locally", body: "The API verifies each Supabase token itself, using Supabase's public keys, before it touches the tree." },
      { title: "Photos behind signed URLs", body: "Images live in a private bucket and are shown through short-lived signed URLs, issued only after the same role check." },
    ],
    metrics: [
      { value: "3", label: "roles per tree: admin, member, viewer" },
      { value: "5", label: "languages in the interface" },
      { value: "30 days", label: "to restore a deleted tree" },
    ],
    stack: ["Next.js 15", "React", "TypeScript", "Tailwind CSS 4", "TanStack Query", "Fastify 5", "Zod", "Neo4j", "Supabase Auth & Storage", "Vitest", "GitHub Actions"],
    links: [
      { label: "Live site", href: "https://treeifyai.vercel.app" },
      { label: "Early version (FamiLink)", href: "https://github.com/md-aafaque/familink" },
    ],
    shots: [{ src: "/work/treeify/landing.png", alt: "Treeify's home page: Preserve your heritage, with a family timeline card", w: 1440, h: 800 }],
    note: "The Treeify code is private. FamiLink, the earlier public version, shows how it started.",
  },
  {
    slug: "niyyatrade",
    name: "NiyyaTrade",
    kicker: "Personal project",
    tagline: "Paper trading that screens every stock against your ethics, and explains each verdict rule by rule.",
    color: "#22c55e",
    status: "Live",
    featured: true,
    summary: [
      "NiyyaTrade is a paper-trading platform with real market data. Before you trade, it checks the company against the framework you choose (AAOIFI halal, ESG or one you build yourself) and explains the verdict in plain numbers.",
      "It runs in production on Vercel, Render and Neon, and its end-to-end tests pass against the live site.",
    ],
    built: [
      "A plugin-based compliance engine: 6 rule plugins power 4 built-in frameworks and user-built custom ones, with per-user thresholds.",
      "Verdicts that fail closed: when fundamentals are missing, the answer is 'insufficient data', never a pass.",
      "Order execution in one Postgres transaction with row-level locking, integer-cent money and average-cost tracking.",
      "Limit orders filled by a watcher that polls Postgres under a single-runner Redis lock.",
      "A market-data layer over about 10,800 tickers on 6 exchanges, with Yahoo Finance, FMP and Upstox fallbacks, Zod-validated payloads and Redis caching.",
      "Multi-currency portfolios with daily exchange rates for 166 currencies, refreshed on demand.",
      "A custom framework builder: pick rules, set thresholds, preview a verdict, save.",
    ],
    decisions: [
      { title: "Fail closed", body: "Missing data never counts as compliant, so a company the provider knows little about can't slip through a halal screen." },
      { title: "One currency per ratio", body: "Debt, assets and revenue are converted to the trading currency before any ratio is taken. Shell read 35.9% (a fail) before this fix; it is 28% (a pass)." },
      { title: "Locks over retries", body: "Two buys racing for the same cash wait on a row lock instead of both succeeding. In a ledger, correctness beats retry loops." },
      { title: "Built for free hosting", body: "Neon for Postgres and Render's free tier for the API, with a wake-up ping and a 'waking the server' banner for cold starts." },
    ],
    metrics: [
      { value: "10,800", label: "tickers across NASDAQ, NYSE, NSE, BSE, LSE and XETRA" },
      { value: "123 + 4", label: "unit and API end-to-end tests in CI", note: "Plus 10 Playwright tests, run against production." },
      { value: "36 ms", label: "cached compliance check (722 ms cold)", note: "Measured locally; production is slower on free hosting." },
    ],
    stack: ["Next.js 16", "NestJS 11", "TypeScript", "Prisma", "PostgreSQL (Neon)", "Redis", "Zod", "Docker Compose", "Jest", "Playwright", "Vercel", "Render"],
    links: [
      { label: "Live site", href: "https://niyyatrade.vercel.app" },
      { label: "Code", href: "https://github.com/md-aafaque/niyyatrade" },
    ],
    shots: [
      { src: "/work/niyyatrade/asset-compliance.jpg", alt: "NiyyaTrade asset page with a compliance verdict under each framework", w: 1280, h: 800 },
      { src: "/work/niyyatrade/landing.jpg", alt: "NiyyaTrade home page", w: 1280, h: 800 },
      { src: "/work/niyyatrade/portfolio.jpg", alt: "NiyyaTrade portfolio with holdings and profit and loss", w: 1280, h: 800 },
      { src: "/work/niyyatrade/framework-builder.jpg", alt: "The custom framework builder with rules and thresholds", w: 660, h: 1068 },
    ],
  },
  {
    slug: "fintrack",
    name: "fintrack",
    kicker: "Personal project",
    tagline: "Bank statements, understood on your own computer, with a local AI whose accuracy is measured, not assumed.",
    color: "#3987e5",
    status: "Live",
    featured: true,
    summary: [
      "fintrack imports Indian bank and credit-card statements, verifies every row against the balances printed on them, and turns them into reports and a searchable app. A small local model answers plain-English questions. Nothing leaves the computer.",
      "The live demo runs the whole app on made-up data, read-only.",
    ],
    built: [
      "An importer for PDF, Excel and CSV statements (2 banks, 4 card issuers) that refuses any file whose rows don't reconcile with its own balances or totals.",
      "Questions answered by a 3B-parameter local model that fills a constrained query form; code turns the form into SQL and computes the numbers.",
      "A reproducible evaluation with an independent answer key, a text-to-SQL baseline, and separate tuning and held-out sets.",
      "A local web app: overview, transactions with a search syntax, calendar, payees, budgets, alerts and phone-sized PDF reports.",
      "A monthly report that schedules itself with Task Scheduler, launchd or systemd, tested in CI by registering real jobs.",
      "A fix for a race that could lose imported transactions while the AI was labelling payees, with a lock that works across processes.",
    ],
    decisions: [
      { title: "The model fills a form, code does the maths", body: "Letting the model write SQL was right 65% of the time. Having it fill a constrained form, which code turns into the query, raised that to 85% on the same held-out questions." },
      { title: "Verify, then trust", body: "Every row must satisfy previous balance + amount = balance. A misread digit or a missing page gets the whole file refused, not silently imported." },
      { title: "The eval disproved the first claim", body: "The README once said every number was right. The new evaluation showed 62.5% for both approaches, and fixing what it found took the form approach to 85%." },
    ],
    metrics: [
      { value: "85%", label: "fully correct on 40 held-out questions", note: "Against 65% for the same model writing SQL. qwen2.5:3b on a 4 GB laptop GPU." },
      { value: "1.4 s", label: "median answer time, on the laptop, no cloud" },
      { value: "789", label: "automated tests in CI on Windows, Linux and macOS" },
    ],
    stack: ["Python", "Ollama", "SQLite", "Vanilla JS", "Matplotlib", "ReportLab", "Docker", "GitHub Actions"],
    links: [
      { label: "Live demo", href: "https://fintrack-live-demo.vercel.app" },
      { label: "Code", href: "https://github.com/md-aafaque/fintrack" },
    ],
    shots: [
      { src: "/work/fintrack/overview.png", alt: "fintrack overview with spending, trends and things to check", w: 2400, h: 1876 },
      { src: "/work/fintrack/ask.png", alt: "Plain-English questions answered by the local model", w: 2400, h: 1600 },
      { src: "/work/fintrack/transactions.png", alt: "Transactions filtered with the search syntax, with a monthly chart", w: 2400, h: 1600 },
      { src: "/work/fintrack/calendar.png", alt: "A month of spending as a heatmap calendar", w: 2400, h: 1600 },
      { src: "/work/fintrack/report.png", alt: "The first page of the phone-sized PDF report", w: 740, h: 1317 },
    ],
  },
  {
    slug: "jarwizz",
    name: "Jarwizz",
    kicker: "Open-source AI assistant",
    tagline: "An AI assistant that lives on your machine: it plans the steps, works your browser, desktop and inbox, and never does what it can't undo without your yes.",
    color: "#33ffa4",
    status: "Live",
    featured: true,
    summary: [
      "Jarwizz is an AI assistant that lives on your machine. Tell it what you need, out loud or in writing, and it plans the steps, works your browser, desktop and Gmail, and reports back in its own voice.",
      "Its brain runs on the laptop's own graphics card, not in someone else's data centre: a 4B-parameter vision model plans, Whisper listens and Piper speaks. The model plans, but code decides what's safe, so nothing it can't undo happens without your word.",
    ],
    built: [
      "A planner that turns a request into steps: fixed rules for simple commands, and a 4-bit, 4B-parameter vision model on llama.cpp for the rest.",
      "Guardrails in code that give every step a risk tier. The model's label can raise a tier, never lower it.",
      "An approval gateway that answers to a click or a spoken yes, and a Stop that cancels everything still waiting.",
      "Channels for the browser (Playwright), the desktop, Gmail and job postings.",
      "A local voice loop: Whisper hears you, Piper answers in its own voice, and a floating orb reacts as it listens and speaks, next to a dashboard of every plan.",
      "A mock mode that fakes the model, browser, desktop and Gmail, so the full app runs in CI.",
    ],
    decisions: [
      { title: "Code decides what's safe", body: "On the irreversible steps the model planned itself, its own labels would have let 11 of 57 run without asking. The rules in code let none through." },
      { title: "Closed loopholes become tests", body: "17 ways around the approval that used to work are now regression tests in bypass.test.js." },
      { title: "Measured on commands it never saw", body: "30 commands were written after the planner was finished and run three times each, so the headline numbers aren't tuned to the test." },
    ],
    metrics: [
      { value: "0 of 75", label: "test runs of irreversible actions went ahead without asking" },
      { value: "91%", label: "of unseen commands sent to the right tool", note: "89% got the right risk tier. Qwen3-VL-4B (Q4_K_M) on a 4 GB Radeon RX 5500M." },
      { value: "210", label: "automated tests, no model or microphone needed" },
    ],
    stack: ["Node.js", "llama.cpp", "Qwen3-VL-4B", "faster-whisper", "Piper", "Playwright", "Gmail API", "SQLite", "React", "Electron", "Python"],
    links: [
      { label: "Website", href: "https://jarwizz.vercel.app" },
      { label: "Code", href: "https://github.com/md-aafaque/jarwizz" },
    ],
    shots: [
      { src: "/work/jarwizz/plan.png", alt: "The Jarwizz chat: each step of a plan with its risk tier and result", w: 1770, h: 1110 },
      { src: "/work/jarwizz/approval.png", alt: "The approval window before an email is sent", w: 1770, h: 1110 },
      { src: "/work/jarwizz/log.png", alt: "The action log with every step, its tier and its outcome", w: 1770, h: 1110 },
    ],
  },
  {
    slug: "imaginary-storage",
    name: "Imaginary Storage",
    kicker: "B.Tech major project · team of 4",
    tagline: "Self-hosted network storage with a C backend, a React frontend and Linux-native security.",
    color: "#a78bfa",
    status: "Code only",
    featured: true,
    summary: [
      "Imaginary Storage is a self-hosted NAS: upload, download, preview and manage files on your own machine, with user accounts, disk mounting, a trash and archival to cold storage.",
      "It was our B.Tech major project, built by a team of four. Avinash Jha and I wrote most of the implementation.",
    ],
    built: [
      "A C backend with fork-per-request isolation, so a crash in one request can't take down the server.",
      "A resumable, chunked upload engine with SHA-256 integrity checks and recovery after interruptions.",
      "Transfer orchestration in a React 19 frontend with Redux Toolkit.",
      "Linux PAM authentication and POSIX ACL authorisation, with role-based access to files.",
      "Lifecycle-based archival to AWS Glacier for long-term cold storage.",
    ],
    decisions: [
      { title: "Use the operating system's security", body: "Accounts and permissions come from Linux itself (PAM and POSIX ACLs), so the NAS respects the same rules as the machine it runs on." },
      { title: "Isolate every request", body: "Forking per request trades some speed for fault containment: one bad request can't corrupt another's state." },
    ],
    metrics: [],
    stack: ["C", "React 19", "Redux Toolkit", "Linux PAM", "POSIX ACLs", "AWS Glacier"],
    links: [{ label: "Team repository", href: "https://github.com/imaginary-storage/NAS" }],
    shots: [],
    note: "Most commits went in from a teammate's account, so the repository's history shows little of my work.",
  },
  {
    slug: "census-trail",
    name: "Census Trail",
    kicker: "Personal project",
    tagline: "India's population at every census since 1901, with every number traced back to its source.",
    color: "#dfae39",
    status: "Live",
    featured: false,
    summary: [
      "An interactive atlas of India's population for 640 districts across 12 censuses (1901–2011). Every figure can be traced to the census table and row it came from.",
    ],
    built: [
      "Maps of population, density, growth and sex ratio, with a timeline through the censuses and any two compared side by side.",
      "A Python pipeline that turns 37 official census workbooks into a 54,578-row dataset, with 35 automated validation checks.",
      "Border checks against the Survey of India's outline that stop any build drifting more than 4 km from it.",
      "A background map cut from 179 MB to 52 MB with no visible change, so the site fits on free hosting.",
    ],
    decisions: [
      { title: "Provenance first", body: "Densities and growth are derived, so each one shows its inputs: Pune's 2011 density is 9,429,408 people ÷ 15,643 km², each with its census table and row." },
    ],
    metrics: [
      { value: "640", label: "districts across 12 censuses" },
      { value: "54,578", label: "rows built from 37 official workbooks" },
      { value: "0", label: "violations in an accessibility audit of 22 screens" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "MapLibre GL", "Python", "Polars", "GeoPandas"],
    links: [
      { label: "Live site", href: "https://census-trail.vercel.app" },
      { label: "Code", href: "https://github.com/md-aafaque/census-trail" },
    ],
    shots: [
      { src: "/work/census-trail/density-2011.png", alt: "Census Trail: India's district population density in 2011", w: 1440, h: 900 },
      { src: "/work/census-trail/side-by-side.png", alt: "Two censuses compared side by side", w: 1440, h: 900 },
      { src: "/work/census-trail/figure-source.png", alt: "A figure traced back to its census table and row", w: 1440, h: 900 },
    ],
  },
  {
    slug: "draw-mafia",
    name: "Draw Mafia",
    kicker: "Personal project",
    tagline: "A multiplayer drawing game where everyone draws the secret word, except the one player who doesn't know it.",
    color: "#00cfff",
    status: "Live",
    featured: false,
    summary: [
      "A real-time browser game for 3 to 8 players. The server runs the whole game, so the imposter's browser never receives the word.",
    ],
    built: [
      "A server-authoritative game engine on Socket.IO, with rooms, turns, voting and the imposter's last guess.",
      "Seats that survive a refresh or a dropped connection in every phase of the game.",
      "Validation and rate limits on everything clients send, and phone and keyboard support.",
      "34 bugs found and fixed, including two that leaked the secret word to the imposter.",
    ],
    decisions: [
      { title: "The server holds the truth", body: "Clients only ever see what their role may see, which closed the leaks that sent the word to the imposter." },
    ],
    metrics: [
      { value: "124", label: "tests, 97% line coverage of the server" },
      { value: "3 ms", label: "median stroke delivery for 200 simulated players", note: "25 rooms on one Node.js process, on a laptop; network delay not included." },
    ],
    stack: ["Node.js", "Express", "Socket.IO", "HTML canvas", "JavaScript", "GitHub Actions"],
    links: [
      { label: "Play it", href: "https://draw-mafia.onrender.com" },
      { label: "Code", href: "https://github.com/md-aafaque/draw-mafia" },
    ],
    shots: [
      { src: "/work/draw-mafia/lobby.png", alt: "Draw Mafia lobby with players and the room code", w: 1160, h: 672 },
      { src: "/work/draw-mafia/guess.png", alt: "The imposter's final guess", w: 1160, h: 672 },
    ],
  },
  {
    slug: "dsssb",
    name: "DSSSB TGT CS Practice",
    kicker: "Personal project",
    tagline: "Free mock tests for a teaching exam, built from 1,778 real questions with their official answer keys.",
    color: "#818cf8",
    status: "Live",
    featured: false,
    summary: [
      "A practice site for the DSSSB TGT Computer Science exam, built from 9 real papers, including the 2026 one, with an exam-style test interface that works offline.",
    ],
    built: [
      "Extractors that read official answer-key PDFs, crop each question and read the key from the sheet's own tick marks.",
      "A test interface that mirrors the real exam: 200 questions, sections that lock in order, a single clock.",
      "Topic drills, a mistakes notebook, 21 ranked cheat sheets and about 290 checked study links.",
      "Readable pages for every paper and sheet, rendered with the app's own code in headless Chrome.",
    ],
    decisions: [
      { title: "Every key checked twice", body: "Each answer was read from the tick mark and from the option's colour; the two agreed for all 200 questions of the 2026 paper." },
    ],
    metrics: [
      { value: "1,778", label: "unique questions from 9 official papers" },
      { value: "271", label: "automated checks, also run against the live site" },
    ],
    stack: ["JavaScript", "Python", "PyMuPDF", "Node.js", "Headless Chrome", "Cloudflare Pages"],
    links: [
      { label: "Live site", href: "https://dsssb-tgt-cs-prep.pages.dev" },
      { label: "Code", href: "https://github.com/md-aafaque/dsssb-tgt-cs-prep" },
    ],
    shots: [
      { src: "/work/dsssb/mock-test.png", alt: "A full mock test in the exam-style interface", w: 1280, h: 860 },
      { src: "/work/dsssb/practice-topics.png", alt: "Practice drills by topic", w: 1280, h: 860 },
    ],
  },
  {
    slug: "quran-journey",
    name: "Qur'an Journey",
    kicker: "In progress",
    tagline: "A guided path through the Qur'an in short, connected Parts, where every claim shows its source.",
    color: "#2dd4bf",
    status: "In progress",
    featured: false,
    summary: [
      "A reading app that walks through the Qur'an in short Parts: the text, a translation, the context, what named scholars explain and where they differ. It is in progress, with drafts awaiting scholarly review.",
    ],
    built: [
      "A content schema where every claim is labelled by kind and must cite its sources, with a validator that rejects anything that doesn't.",
      "A Read, Understand and Study switch that sets how deep each Part goes.",
      "Audio lessons, with the Qur'an always played from a human reciter.",
      "An app that installs on a phone and keeps opened Parts readable offline.",
    ],
    decisions: [
      { title: "Only people move a Part forward", body: "AI-assisted drafts can never pass review on their own; the validator rejects any AI actor that tries." },
    ],
    metrics: [
      { value: "105", label: "tests, including ones that prove each content rule fires" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Supabase", "PWA"],
    links: [
      { label: "Live site", href: "https://quran-journey-ecru.vercel.app" },
      { label: "Code", href: "https://github.com/md-aafaque/quran-journey" },
    ],
    shots: [
      { src: "/work/quran-journey/2-claims-and-sources.png", alt: "Scholars' views with source chips, one opened to its quote", w: 2720, h: 1800 },
      { src: "/work/quran-journey/1-depth-switch.png", alt: "The same Part at Read, Understand and Study depth", w: 2412, h: 1298 },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
