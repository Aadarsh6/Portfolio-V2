# Aadarsh Mishra — Portfolio

> **A portfolio you can operate.** Press `` ` `` or `Ctrl/⌘ + K` anywhere on the site.

A full-stack developer portfolio built around one idea: **the page as an instrument**. It has a command line, a reticle cursor, live telemetry, and five real works presented as case studies.

🔗 **Live:** [aadarshm.me](https://aadarshm.me)

---

## ✨ Features

- **Operable terminal:** A working shell (`⌘K` / `Ctrl+K` / `` ` ``) that drives the whole site. `work 3` opens a case study, `about` glides to a section, `email` copies to clipboard, and `theme` switches rooms. Includes command history (↑/↓) and easter eggs.
- **Eclipse theme transition:** Light/dark mode sweeps across the page from the toggle button instead of hard-swapping.
- **Signature intro:** A traced, animated version of my handwritten signature plays once per session, then a faster pass afterward.
- **Case-study overlays:** Full-screen takeovers per project with scroll parallax plates, typographic fallback covers when a screenshot doesn't exist, focus trapping, and `Esc` to close.
- **Instrument chrome:** Reticle cursor with element snapping, a live telemetry rail (cursor position / scroll depth / local time), animated film grain, and scroll-velocity skew.
- **Accessibility:** Full reduced-motion support across every feature, keyboard operability everywhere, focus restoration after overlays, and semantic tokens for contrast in both themes.

---

## 🛠️ Tech Stack

| Category   | Tools                                                              |
| ---------- | ------------------------------------------------------------------ |
| Framework  | React 19 + TypeScript + Vite                                       |
| Styling    | Tailwind CSS v4 (semantic design tokens, one variable set per theme) |
| Animation  | Framer Motion (springs, overlays, scroll-linked motion)            |
| Scrolling  | Lenis (smooth scroll + anchor gliding)                             |
| Fonts      | Clash Display, Satoshi (Fontshare), IBM Plex Mono (Google Fonts)   |

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/Aadarsh6/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Create a production build (output in dist/)
npm run build
```

---

## 📁 Project Structure

```text
src/
├── Portfolio.tsx              # Page composition + intro gating
├── Context/
│   └── ThemeContext.tsx       # Theme state + the eclipse transition
├── Sections/                  # Hero, Projects, Skills, About, Contact
├── components/
│   ├── NavBar.tsx             # Hide-on-scroll, progress hairline, ⌘K button
│   ├── IntroSignature.tsx     # Animated SVG signature splash
│   ├── Footer.tsx
│   └── Ui/
│       ├── Terminal.tsx       # The operable shell (site USP)
│       ├── CustomCursor.tsx   # Reticle cursor + snake body
│       ├── Telemetry.tsx      # Live left-edge readout
│       ├── BlueprintField.tsx # Cursor-tracking grid backdrop
│       ├── MagneticButton.tsx
│       └── Container.tsx      # Single source of page width
├── Data/                      # All content lives here, edit these
│   ├── Project.ts             # The five works
│   ├── Skils.ts               # Skill groups
│   ├── Socials.ts             # Profile links
│   └── SignaturePath.ts       # Traced signature SVG path
└── lib/
    └── lenis.ts               # Smooth scroll + anchor gliding
```

---

## 🎨 Customization

- **Colors:** Everything derives from the tokens in `src/index.css` (`--paper`, `--ink`, `--accent`, …). Change the values and the entire site, cursor, grain, and terminal follow.
- **Content:** Edit `src/Data/*.ts`. Projects carry title, year, discipline, one-liner, description, highlights, tech, and links. Missing cover images degrade to typographic plates automatically.
- **Terminal commands:** Edit the `switch` block in `src/components/Ui/Terminal.tsx`.

---

## 📌 Assets to Add

| File                                  | Purpose                                                  |
| ------------------------------------- | -------------------------------------------------------- |
| `public/Aadarsh_Mishra_Resume.pdf`    | Wired into hero, contact, footer, and terminal           |
| `public/og-image.png`                 | Social preview image (1200×630)                          |
| `public/projects/*.png`               | Project cover images                                     |

---

## 📄 License

**All rights reserved.** This is a personal site. The code structure and techniques are free to learn from, but the content and signature are mine.
