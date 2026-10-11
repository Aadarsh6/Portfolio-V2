// The Exhibition — five works, five disciplines.
// Order = inventory order (Inv. 001 opens the show).

export interface Project {
  id: string;
  title: string;
  year: string;          // placard date, e.g. "2025" — hidden while empty
  discipline: string;    // e.g. "Systems · Security"
  oneLiner: string;      // the placard's punch line
  description: string;   // wall text — 2–3 sentences
  highlights: string[];  // Viewing Room case-study bullets
  tech: string[];
  coverImage: string;
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "glypha",
    title: "GLYPHA",
    year: "2026", // ← TODO
    discipline: "Systems · Security",
    oneLiner: "Encrypted peer-to-peer chat, straight through the terminal.",
    description:
      "Glypha is peer-to-peer messaging over raw TCP sockets — no server in the middle, nothing readable on the wire. Every message is authenticated and encrypted with PyNaCl, identities are persistent key pairs you verify by fingerprint, and history sits encrypted on disk in SQLite. Twenty-two automated tests keep each of those claims honest.",
    highlights: [
      "Peer-to-peer messaging over raw TCP sockets with length-prefixed binary framing and authenticated encryption via PyNaCl.",
      "Persistent peer identities, public-key fingerprint verification, and encrypted local history using SecretBox and SQLite.",
      "22 automated tests covering storage round-trips, message ordering, peer isolation, data-at-rest encryption, and wrong-key regression behaviour.",
    ],
    tech: ["Python", "TCP Sockets", "PyNaCl", "SQLite", "pytest"],
    coverImage: "/projects/glypha.png", // ← TODO (see cover notes)
    // link: none — terminal piece, GitHub carries it. Add if that changes.
    github: "https://github.com/Aadarsh6/GLYPHA", // ← TODO
  },
  {
    id: "x-craft",
    title: "X-craft",
    year: "2025", // ← TODO
    discipline: "AI Product",
    oneLiner: "A prompt in — a thread that sounds like you, out.",
    description:
      "A full-stack AI writing studio for X: React and TypeScript on the front, an Express REST API with PostgreSQL and Prisma behind it, and Gemini doing the drafting. Structured prompt workflows run across six tone profiles and three post formats — with validation, error handling, and fallbacks so a bad model response never reaches the user. OAuth 2.0 in, social publishing out; the backend was migrated from Appwrite to a hand-built Express stack along the way.",
    highlights: [
      "Full-stack AI writing application — React + TypeScript front end, Express REST API, PostgreSQL with Prisma.",
      "Structured prompt workflows across six tone profiles and three post formats, with input validation, error handling, and fallback behaviour.",
      "OAuth 2.0 authentication and social publishing; migrated backend functionality from Appwrite to Express and PostgreSQL.",
    ],
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Gemini"],
    coverImage: "/projects/project1-1.png",
    link: "https://xcraft.aadarshm.me/",
    github: "https://github.com/Aadarsh6/X-PostGenerator",
  },
  {
    id: "focuszen",
    title: "FocusZen",
    year: "2025", // ← TODO
    discipline: "Browser · Productivity",
    oneLiner: "Deep work, enforced at the browser itself.",
    description:
      "FocusZen is two surfaces working as one: a published Manifest V3 Chrome extension that enforces, and a React dashboard that plans. The extension blocks distracting sites and tracks time through a background service worker and chrome.storage; the dashboard runs focus timers and allowed-site lists, with sessions synchronised from web to extension. Distraction gets handled where it actually happens — in the tab.",
    highlights: [
      "Published Manifest V3 Chrome extension with website blocking and time tracking via a background service worker and chrome.storage.",
      "Companion React dashboard with focus timers, allowed-site configuration, and local persistence.",
      "Web-to-extension session synchronisation keeps focus state consistent across both surfaces.",
    ],
    tech: ["React", "JavaScript", "Chrome Extension APIs", "Vite", "Tailwind"],
    coverImage: "/projects/project2-2.png",
    link: "https://focuszen.aadarshm.me/",
    github: "https://github.com/Aadarsh6/FocusZen-WEB",
  },
  {
    id: "revive-ai",
    title: "Revive AI",
    year: "", // ← TODO
    discipline: "Payments · Automation",
    oneLiner: "Failed payments that recover themselves — with judgment where it counts.",
    description:
      "A webhook-driven payment recovery pipeline built on Razorpay: every event is HMAC-verified, persisted to PostgreSQL, then routed through a deterministic policy engine that sends AI-generated recommendations into AUTO, HUMAN, or BLOCK lanes before anything executes. It also survived a real race condition — reproduced, then fixed with conditional atomic updates, idempotent processing, and fail-safe handling of malformed AI output. The boring parts are the strong parts.",
    highlights: [
      "Webhook-driven recovery pipeline with Razorpay integration, HMAC signature verification, and PostgreSQL persistence.",
      "Deterministic policy engine routing AI-generated recommendations to AUTO, HUMAN, or BLOCK before execution.",
      "Reproduced and fixed a webhook concurrency race using conditional atomic updates; implemented idempotent processing and fail-safe handling of malformed AI output.",
    ],
    tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Groq", "Razorpay"],
    coverImage: "/projects/revive-ai.png", // ← TODO (see cover notes)
    // link: "", // ← TODO if it's deployed
    github: "https://github.com/Aadarsh6/Revenue-Recover-Razorpay-AI",
  },
    {
    id: "incidentlens",
    title: "IncidentLens",
    year: "2026", 
    discipline: "Ops · Reliability",
    oneLiner: "Failed deployments, diagnosed from real log evidence — not unchecked AI claims.",
    description:
      "When a deployment fails and there's no SRE team on call, you're left with hundreds of log lines and a bad option: paste them into a chatbot and hope nothing sensitive leaks. IncidentLens redacts secrets before any analysis, runs six deterministic failure detectors over the log, and lets an optional AI layer — Amazon Bedrock's Nova Lite — write the explanations. The AI never gets the final say: every finding must cite evidence that actually exists at the cited line, and anything unverifiable is rejected.",
    highlights: [
      "Secret redaction before analysis — sensitive values are stripped before anything reaches the AI layer.",
      "Six deterministic failure detectors plus optional AI explanations via Amazon Bedrock Nova Lite, with graceful degradation when the AI layer is unavailable.",
      "A deterministic citation validator checks every AI finding against the original log lines — unverifiable findings are rejected, never presented as diagnoses.",
    ],
    tech: ["TypeScript", "React.js", "Node.js", "Amazon Bedrock", "AWS"], // ← confirm/correct — I guessed from the shape
    coverImage: "/projects/incidentlens.png",
    link: "https://main.d3q0kud5rfn74o.amplifyapp.com/", // ← TODO if deployed
    github: "https://github.com/Aadarsh6/IncidentLense", 
  },
];