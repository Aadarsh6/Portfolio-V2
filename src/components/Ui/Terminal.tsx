import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "../../Context/ThemeContext";
import { projects } from "../../Data/Project";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* The shell — the portfolio is operable by command line.
   Fixed terminal colors on purpose: it's diegetic. A real terminal
   is dark ink regardless of the room around it. */

type Tone = "dim" | "accent" | "ok" | "echo";
type Line = { id: number; text: string; tone?: Tone };

let lineId = 0;
const nextId = () => ++lineId;

const PROMPT = "visitor@aadarshm:~$";
const EMAIL = "aadarshakmishra16@gmail.com";
const RESUME_URL = "/Aadarsh_Mishra_Resume.pdf";

const BOOT_LINES = [
  "Aadarsh Mishra — portfolio shell v1.0",
  "5 works indexed · delhi node online · type `help`",
];

const HELP: [string, string][] = [
  ["work [n]", "list the works · open case study n (1–5)"],
  ["resume · cv", "open my résumé (PDF)"],
  ["about · stack · contact · top", "glide to a section"],
  ["email", "copy my email to your clipboard"],
  ["github · x · linkedin", "open profiles"],
  ["theme", "toggle daylight / nocturne"],
  ["whoami", "…"],
  ["clear", "wipe the screen"],
  ["close", "shut the terminal (esc works too)"],
];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Terminal() {
  const reduced = useReducedMotion();
  const { theme, toggleTheme } = useTheme();

  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const historyIndex = useRef(-1);
  const bootedRef = useRef(false);
  const handoffRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const print = (text: string, tone?: Tone) =>
    setLines((ls) => [...ls, { id: nextId(), text, tone }]);

  /* Keep the body pinned to the newest output. */
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines, open]);

  /* Toggle: ` key, ⌘K / Ctrl+K, or the navbar / footer button event.
     Never hijacks keys while the visitor is typing in a field. */
  useEffect(() => {
    const toggle = () =>
      setOpen((v) => {
        if (!v) restoreRef.current = document.activeElement as HTMLElement | null;
        return !v;
      });

    const onKey = (e: KeyboardEvent) => {
      if (open && e.key === "Escape") {
        setOpen(false);
        return;
      }
      const t = e.target as HTMLElement | null;
      const typing = !!t?.closest("input, textarea, [contenteditable='true']");
      if (
        !typing &&
        (e.key === "`" ||
          ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"))
      ) {
        e.preventDefault();
        toggle();
      }
    };

    const onExternal = () => toggle();
    window.addEventListener("keydown", onKey);
    window.addEventListener("portfolio:terminal", onExternal);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("portfolio:terminal", onExternal);
    };
  }, [open]);

  /* Focus in/out + the flag CaseStudy's Esc handler checks so the
     two never close each other in the same keypress. */
  useEffect(() => {
    if (open) {
      document.body.dataset.terminal = "1";
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => {
        delete document.body.dataset.terminal;
        clearTimeout(t);
      };
    }
    delete document.body.dataset.terminal;
    // If a case study just took over (`work n`), focus belongs to it —
    // don't yank it back to whatever opened the terminal.
    if (handoffRef.current) {
      handoffRef.current = false;
    } else {
      restoreRef.current?.focus?.();
    }
  }, [open]);

  /* First-open boot sequence. */
  useEffect(() => {
    if (!open || bootedRef.current) return;
    bootedRef.current = true;
    if (reduced) {
      const timeout = window.setTimeout(() => {
        setLines(BOOT_LINES.map((text) => ({ id: nextId(), text, tone: "dim" as const })));
      }, 0);
      return () => window.clearTimeout(timeout);
    }
    BOOT_LINES.forEach((text, i) => {
      setTimeout(() => print(text, "dim"), 180 + i * 280);
    });
  }, [open, reduced]);

  const goTo = (hash: string, label: string) => {
    const el = document.querySelector(hash);
    if (!el) {
      print(`no route: ${hash}`, "dim");
      return;
    }
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
    if (lenis?.scrollTo) lenis.scrollTo(el as HTMLElement, { offset: -76 });
    else el.scrollIntoView({ behavior: "smooth" });
    print(`→ ${label}`, "ok");
  };

  const openProject = (i: number) => {
    const p = projects[i];
    if (!p) {
      print(`no work at that index — try 1–${projects.length}`, "dim");
      return;
    }
    print(`opening ${pad(i + 1)} — ${p.title}…`, "ok");
    handoffRef.current = true; // focus belongs to the case study now
    window.dispatchEvent(new CustomEvent("portfolio:open-project", { detail: i }));
    setTimeout(() => setOpen(false), 300);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      print(`copied → ${EMAIL}`, "ok");
    } catch {
      print(`clipboard blocked — ${EMAIL}`, "dim");
    }
  };

  const run = (raw: string) => {
    const cmd = raw.trim();
    print(`${PROMPT} ${cmd}`, "echo");
    if (!cmd) return;

    setHistory((h) => [...h, cmd]);
    historyIndex.current = -1;

    const [name, ...args] = cmd.split(/\s+/);
    const lower = name.toLowerCase();

    switch (lower) {
      case "help":
        HELP.forEach(([c, d]) => print(`  ${c.padEnd(32)} ${d}`, "dim"));
        break;

      case "work":
      case "works":
      case "ls":
        if (args[0]) {
          openProject(parseInt(args[0], 10) - 1);
        } else {
          projects.forEach((p, i) =>
            print(`  ${pad(i + 1)}  ${p.title} — ${p.oneLiner}`, "dim"),
          );
          print("open one with: work <n>", "dim");
        }
        break;

      case "open":
        openProject(parseInt(args[0] ?? "", 10) - 1);
        break;

      case "about":
        goTo("#about", "about");
        break;
      case "stack":
      case "skills":
        goTo("#skills", "stack");
        break;
      case "contact":
      case "mail":
        goTo("#contact", "contact");
        break;
      case "top":
      case "home":
        goTo("#hero", "top");
        break;

      case "email":
        copyEmail();
        break;

      case "resume":
      case "cv":
        window.open(RESUME_URL, "_blank");
        print("→ opening résumé…", "ok");
        break;

      case "github":
        window.open("https://github.com/Aadarsh6", "_blank");
        print("→ github.com/Aadarsh6", "ok");
        break;
      case "x":
      case "twitter":
        window.open("https://x.com/Aadarsh_MM", "_blank");
        print("→ x.com/Aadarsh_MM", "ok");
        break;
      case "linkedin":
        window.open("https://www.linkedin.com/in/aadarsh-mishra-883549418/", "_blank");
        print("→ linkedin.com/in/aadarsh-mishra", "ok");
        break;

      case "theme":
        toggleTheme();
        print(`→ ${theme === "dark" ? "daylight" : "nocturne"}`, "ok");
        break;

      case "whoami":
        print("visitor — probably a developer with good taste", "dim");
        break;

      case "glypha":
        print("GLYPHA v2.3.0 — encrypted · peer-to-peer · local-first", "accent");
        print("this shell's older sibling. try: work 1", "dim");
        break;

      case "clear":
        setLines([]);
        return;

      case "close":
      case "exit":
      case "q":
        setOpen(false);
        return;

      case "sudo":
        if (cmd.toLowerCase() === "sudo hire me") {
          print("permission granted ✓", "ok");
          print("opening a direct line…", "dim");
          setTimeout(() => {
            window.location.href = `mailto:${EMAIL}`;
          }, 600);
        } else {
          print("visitor is not in the sudoers file. this incident will be reported.", "dim");
        }
        break;

      default:
        print(`command not found: ${name} — try \`help\``, "dim");
    }
  };

  /* Enter is handled by the form's onSubmit only — handling it here
     as well made every command run twice (keydown + submit). */
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault(); // it's a shell — Tab stays home
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const i =
        historyIndex.current === -1
          ? history.length - 1
          : Math.max(0, historyIndex.current - 1);
      historyIndex.current = i;
      setValue(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex.current === -1) return;
      const i = historyIndex.current + 1;
      if (i >= history.length) {
        historyIndex.current = -1;
        setValue("");
      } else {
        historyIndex.current = i;
        setValue(history[i]);
      }
    }
  };

  const toneClass: Record<Tone, string> = {
    dim: "text-[#ece5da]/45",
    accent: "text-[#e5484d]",
    ok: "text-[#e5484d]",
    echo: "text-[#ece5da]/55",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Portfolio terminal"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-x-0 top-0 z-[170] border-b border-[#3a322b] bg-[#141110]/[0.97] backdrop-blur-sm"
        >
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ece5da]/40 md:px-6">
            <span>aadarsh@portfolio — tty1</span>
            <span className="hidden sm:block">` or ⌘K toggles · esc closes</span>
          </div>

          <div
            ref={bodyRef}
            data-lenis-prevent
            className="max-h-[52vh] overflow-y-auto overscroll-contain px-4 py-4 font-mono text-[12.5px] leading-[1.7] text-[#ece5da] md:px-6"
          >
            {lines.map((l) => (
              <p key={l.id} className={`whitespace-pre-wrap ${toneClass[l.tone ?? "echo"]}`}>
                {l.text}
              </p>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                run(value);
                setValue("");
              }}
              className="mt-1 flex items-center gap-2"
            >
              <span className="shrink-0">
                <span className="text-[#e5484d]">visitor</span>
                <span className="text-[#ece5da]/50">@aadarshm:~$</span>
              </span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="type `help`…"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                aria-label="Terminal input"
                className="w-full flex-1 bg-transparent text-[#ece5da] caret-[#e5484d] outline-none placeholder:text-[#ece5da]/25"
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Terminal;