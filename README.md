Aadarsh Mishra, Portfolio
A portfolio you can operate. Press ` or Ctrl+K anywhere on the site.

Full-stack developer portfolio built around one idea: the page as aninstrument — a command line, a reticle cursor, live telemetry, and fivereal works presented as case studies.

URL: https://aadarshm.me

Features
Operable terminal — a working shell (⌘K / Ctrl+K / backtick) thatdrives the whole site: work 3 opens a case study, about glides toa section, email copies to clipboard, theme switches rooms.Command history (↑/↓), easter eggs included.
Eclipse theme transition — light/dark change sweeps across thepage from the toggle button instead of hard-swapping.
Signature intro — a traced, animated version of my handwrittensignature plays once per session, then a faster pass afterward.
Case-study overlays — full-screen takeovers per project withscroll parallax plates, typographic fallback covers when ascreenshot doesn't exist, focus trapping, Esc to close.
Instrument chrome — reticle cursor with element snapping, livetelemetry rail (cursor position / scroll depth / local time),animated film grain, scroll-velocity skew.
Accessibility — full reduced-motion support across every feature,keyboard operability everywhere, focus restoration after overlays,semantic tokens for contrast in both themes.
Stack
React 19 + TypeScript + Vite
Tailwind CSS v4 (semantic design tokens — one variable set flips per theme)
Framer Motion (springs, overlays, scroll-linked motion)
Lenis (smooth scroll + anchor gliding)
Fonts: Clash Display, Satoshi (Fontshare), IBM Plex Mono (Google Fonts)
Getting started
git clone https://github.com/Aadarsh6/portfolio.gitcd portfolionpm installnpm run dev      # http://localhost:5173npm run build    # production build → dist/
Project structure
text

src/
├── Portfolio.tsx              # page composition + intro gating
├── Context/
│   └── ThemeContext.tsx       # theme state + the eclipse transition
├── Sections/                  # Hero, Projects, Skills, About, Contact
├── components/
│   ├── NavBar.tsx             # hide-on-scroll, progress hairline, ⌘K button
│   ├── IntroSignature.tsx     # animated SVG signature splash
│   ├── Footer.tsx
│   └── Ui/
│       ├── Terminal.tsx       # the operable shell (site USP)
│       ├── CustomCursor.tsx   # reticle cursor + snake body
│       ├── Telemetry.tsx      # live left-edge readout
│       ├── BlueprintField.tsx # cursor-tracking grid backdrop
│       ├── MagneticButton.tsx
│       └── Container.tsx      # single source of page width
├── Data/                      # all content lives here — edit these
│   ├── Project.ts             # the five works
│   ├── Skils.ts               # skill groups
│   ├── Socials.ts             # profile links
│   └── SignaturePath.ts       # traced signature SVG path
└── lib/
    └── lenis.ts               # smooth scroll + anchor gliding
Customization
Colors — everything derives from the tokens in src/index.css
(--paper, --ink, --accent…). Change the values; the entire
site, cursor, grain, and terminal follow.
Content — src/Data/*.ts. Projects carry title, year,
discipline, one-liner, description, highlights, tech, links; missing
cover images degrade to typographic plates automatically.
Terminal commands — the switch block in components/Ui/Terminal.tsx.
Assets to add
public/Aadarsh_Mishra_Resume.pdf (wired into hero, contact, footer, terminal)
public/og-image.png (1200×630)
public/projects/*.png — project covers
License
All rights reserved — it's a personal site. The code structure and
techniques are free to learn from; the content and signature are mine.
