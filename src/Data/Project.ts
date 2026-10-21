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
    year: "2026",
    discipline: "Systems · Security",
    oneLiner: "Private conversations, built from raw sockets.",
    description:
      "GLYPHA is a Python-based, peer-to-peer terminal chat application built around raw TCP sockets, authenticated encryption, and persistent identities. PyNaCl's Box encrypts messages in transit, public-key fingerprints let peers verify each other's identities, and SecretBox encrypts local message history stored in SQLite. An optional rendezvous/relay path helps peers connect across restrictive networks, while 22 automated tests cover storage, message ordering, peer isolation, and encryption guarantees.",
    highlights: [
      "Implemented peer-to-peer communication over TCP sockets with four-byte length-prefixed message framing and authenticated encryption using PyNaCl.",
      "Built persistent key management, public-key fingerprint verification, and encrypted local chat history using SecretBox and SQLite.",
      "Added direct-connect and rendezvous/relay commands for peer discovery and NAT traversal attempts, with 22 automated tests covering storage round-trips, message ordering, peer isolation, ciphertext-at-rest guarantees, and wrong-key failures.",
    ],
    tech: ["Python", "TCP Sockets", "PyNaCl", "SQLite", "pytest", "prompt_toolkit"],
    coverImage: "/projects/glypha.png",
    link: "http://glypha.aadarshm.me/",
    github: "https://github.com/Aadarsh6/GLYPHA",
  },
  {
    id: "x-craft",
    title: "X-craft",
    year: "2025",
    discipline: "AI Product",
    oneLiner: "A rough idea in. An X post that sounds like you out.",
    description:
      "X-craft is a full-stack AI writing studio that turns rough ideas into posts and threads tailored to a chosen voice. Its React and TypeScript frontend connects to an Express REST API backed by PostgreSQL and Prisma, with structured generation workflows spanning six tone profiles and three content formats. The application also incorporates OAuth 2.0 authentication, input validation, error handling, model-response fallbacks, and social publishing, following a migration from Appwrite to a custom backend.",
    highlights: [
      "Built a full-stack AI content-generation application using React, TypeScript, Express, PostgreSQL, and Prisma.",
      "Designed structured prompting workflows across six tone profiles and three formats: single posts, threads, and long-form content, with character-limit awareness and response validation.",
      "Implemented OAuth 2.0 authentication and social publishing workflows, migrating backend functionality from Appwrite to an Express and PostgreSQL architecture.",
    ],
    tech: ["React", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "Gemini"],
    coverImage: "/projects/xcraft.png",
    link: "https://xcraft.aadarshm.me/",
    github: "https://github.com/Aadarsh6/X-PostGenerator",
  },
  {
    id: "focuszen",
    title: "FocusZen",
    year: "2025",
    discipline: "Browser · Productivity",
    oneLiner: "Deep work, enforced where distractions begin.",
    description:
      "FocusZen combines a Chrome extension with a web dashboard to help users structure and protect focused work sessions. The Manifest V3 extension uses browser APIs, a background service worker, and chrome.storage to block distracting websites and maintain focus-related state, while the React dashboard provides session controls, timers, statistics, and allowed-site configuration. Communication between the web application and extension connects the planning experience to the browser where distractions actually occur.",
    highlights: [
      "Built a Manifest V3 Chrome extension with website blocking, focus-state management, and time tracking using a background service worker and chrome.storage.",
      "Developed a React dashboard with focus sessions, configurable timers, allowed-site settings, and productivity statistics.",
      "Implemented web-to-extension messaging and session synchronisation to coordinate focus controls across the dashboard and browser extension.",
    ],
    tech: ["React", "JavaScript", "Chrome Extension APIs", "Vite", "Tailwind CSS"],
    coverImage: "/projects/focuszen.png",
    link: "https://focuszen.aadarshm.me/",
    github: "https://github.com/Aadarsh6/FocusZen-WEB",
  },
  {
    id: "revive-ai",
    title: "Revive AI",
    year: "2026",
    discipline: "Payments · Automation",
    oneLiner: "Recover failed payments without handing authority to AI.",
    description:
      "Revive AI is a payment-recovery system built around Razorpay webhooks, PostgreSQL persistence, and a deterministic policy engine. Incoming events undergo HMAC signature verification before processing, while AI-generated recovery recommendations are evaluated and routed into AUTO, HUMAN, or BLOCK decisions before execution. The system addresses duplicate events and concurrent webhook processing through idempotency and conditional atomic database updates, with fail-safe handling for malformed AI output and human escalation for high-risk cases.",
    highlights: [
      "Integrated Razorpay webhook events with HMAC signature verification, persistent payment records, and a PostgreSQL-backed recovery workflow.",
      "Designed a deterministic policy engine that routes AI-generated recommendations into AUTO, HUMAN, or BLOCK lanes, with economic guardrails and human escalation for high-risk cases.",
      "Reproduced and fixed a webhook concurrency race using conditional atomic updates, idempotent processing, and fail-safe handling of malformed AI responses to prevent duplicate or unsafe recovery actions.",
    ],
    tech: ["TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Groq", "Razorpay"],
    coverImage: "/projects/revive.png",
    github: "https://github.com/Aadarsh6/Revenue-Recover-Razorpay-AI",
  },
  {
    id: "incidentlens",
    title: "IncidentLens",
    year: "2026",
    discipline: "Ops · Reliability",
    oneLiner: "Every diagnosis must prove itself against the logs.",
    description:
      "IncidentLens investigates failed deployments and stack traces by combining secret redaction, deterministic failure detection, and optional AI-generated explanations. Its analysis pipeline redacts sensitive values before model processing, runs six rule-based detectors, and can use Amazon Bedrock's Nova Lite to explain the findings. A deterministic citation validator checks proposed findings against the original log lines and rejects unverifiable claims, while rule-based diagnosis remains available when the AI layer is unavailable.",
    highlights: [
      "Built a log-analysis pipeline that redacts detected secrets before analysis and AI processing, reducing the risk of exposing sensitive deployment data.",
      "Implemented six deterministic failure detectors and an optional Amazon Bedrock Nova Lite explanation layer, with rule-only operation when AI is unavailable.",
      "Added deterministic evidence validation that checks AI-generated citations against actual source log lines and rejects findings that cannot be verified.",
    ],
    tech: ["TypeScript", "React", "Node.js", "Amazon Bedrock", "AWS"],
    coverImage: "/projects/incidentlens.png",
    link: "https://main.d3q0kud5rfn74o.amplifyapp.com/",
    github: "https://github.com/Aadarsh6/IncidentLense",
  },
];