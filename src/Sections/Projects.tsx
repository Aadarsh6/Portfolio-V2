import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "../Data/Project";
import Container from "../components/Ui/Container";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

const stop = (e: React.MouseEvent) => e.stopPropagation();

/* Typographic cover — no screenshot? The name IS the visual. */
function TypographicCover({
  project,
  variant = "compact",
}: {
  project: Project;
  variant?: "compact" | "large";
}) {
  const large = variant === "large";
  return (
    <div className={`absolute inset-0 flex flex-col justify-between ${large ? "p-6 md:p-10" : "p-4"}`}>
      <div
        className={`flex items-baseline justify-between font-mono uppercase tracking-[0.2em] text-ink/40 ${
          large ? "text-[10px]" : "text-[9px]"
        }`}
      >
        <span>{project.discipline}</span>
        <span>{project.year || "TBD"}</span>
      </div>
      <p
        className={`font-display font-semibold uppercase tracking-tight text-ink/85 ${
          large ? "text-4xl md:text-7xl" : "text-xl"
        }`}
      >
        {project.title}
      </p>
      {large && (
        <p className="max-w-[40ch] text-sm leading-relaxed text-ink/50">
          {project.oneLiner}
        </p>
      )}
    </div>
  );
}

/* One index row — compact by design; the case study is the showcase. */
function Row({
  project,
  index,
  visited,
  onOpen,
  onEnter,
}: {
  project: Project;
  index: number;
  visited: boolean;
  onOpen: () => void;
  onEnter: () => void;
}) {
  const [broken, setBroken] = useState(false);
  const hasImage = !!project.coverImage && !broken;

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} case study`}
      onClick={onOpen}
      onMouseEnter={onEnter}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: EASE }}
      className="group flex cursor-pointer items-center gap-5 border-t border-hairline py-5 transition-colors duration-300 last:border-b hover:bg-ink/[0.025] md:gap-8 md:py-6"
    >
      {/* Number + catalogue tick — the tick fills once you've read the work */}
      <span className="flex w-8 shrink-0 flex-col items-start gap-1.5">
        <span className="font-mono text-[11px] text-accent">{pad(index + 1)}</span>
        <span
          aria-hidden="true"
          title={visited ? "Viewed" : undefined}
          className={`h-px w-3.5 ${visited ? "bg-accent" : "bg-hairline"}`}
        />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent md:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 max-w-[62ch] truncate text-sm text-ink/50">
          {project.oneLiner}
        </p>
      </div>

      {project.tech.length > 0 && (
        <p className="hidden max-w-[200px] shrink-0 truncate font-mono text-[11px] uppercase tracking-[0.08em] text-ink/40 lg:block">
          {project.tech.slice(0, 3).join(" / ")}
        </p>
      )}

      <div className="hidden shrink-0 flex-col items-end gap-1 md:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/40">
          {project.year}
        </span>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={stop}
            aria-label={`${project.title} — live site, opens in new tab`}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent transition-opacity hover:opacity-70"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Live
          </a>
        )}
      </div>

      <div className="shrink-0 md:hidden">
        {hasImage ? (
          <img
            src={project.coverImage}
            alt=""
            onError={() => setBroken(true)}
            className="h-16 w-24 border border-hairline object-cover"
          />
        ) : (
          <div className="flex h-16 w-24 items-center justify-center border border-hairline bg-raised px-1 text-center font-mono text-[8px] uppercase leading-tight tracking-wide text-ink/40">
            {project.discipline}
          </div>
        )}
      </div>

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stop}
          aria-label={`${project.title} source on GitHub`}
          className="hidden shrink-0 text-ink/30 transition-colors hover:text-ink md:block"
        >
          <SiGithub size={15} />
        </a>
      )}

      <ArrowUpRight
        size={18}
        aria-hidden="true"
        className="shrink-0 text-ink/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
      />
    </motion.div>
  );
}

function PreviewFrame({ project }: { project: Project }) {
  const [broken, setBroken] = useState(false);
  return project.coverImage && !broken ? (
    <img
      src={project.coverImage}
      alt=""
      onError={() => setBroken(true)}
      className="h-full w-full object-cover"
    />
  ) : (
    <TypographicCover project={project} />
  );
}

/* Case-study cover — own component + own broken-image state, and it
   lives inside the per-project keyed subtree, so it remounts fresh
   on every Next: a 404 on project 1 never bleeds into project 2. */
function CaseCover({ project }: { project: Project }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-hairline bg-raised">
      {project.coverImage && !broken ? (
        <img
          src={project.coverImage}
          alt={`${project.title} — interface`}
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <TypographicCover project={project} variant="large" />
      )}
    </div>
  );
}

/* Case study overlay — curtain up, wheel-scrolls (data-lenis-prevent),
   Esc closes (deferring to the terminal if it's open), focus trapped
   inside, focus returns to the opener. */
function CaseStudy({
  index,
  onClose,
  onNext,
}: {
  index: number;
  onClose: () => void;
  onNext: () => void;
}) {
  const project = projects[index];
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.body.dataset.terminal) return; // terminal owns this keypress
        onClose();
        return;
      }
      // Focus trap — Tab cycles within the dialog, never behind it.
      if (e.key === "Tab") {
        const focusables = overlayRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.removeEventListener("keydown", onKey);
      restoreRef.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextProject = projects[(index + 1) % projects.length];

  return (
    <motion.div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — case study`}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ duration: 0.5, ease: EASE }}
      className="fixed inset-0 z-[150] bg-paper"
    >
      <div
        ref={scrollRef}
        data-lenis-prevent
        className="h-full overflow-y-auto overscroll-contain"
      >
        <div className="sticky top-0 z-10 border-b border-hairline bg-paper/90 backdrop-blur-md">
          <Container className="flex items-center justify-between gap-4 py-4">
            <span className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50">
              {pad(index + 1)} — {project.title}
            </span>
            <div className="flex shrink-0 items-center gap-4">
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-ink/35 md:block">
                Esc to close
              </span>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center border border-hairline text-ink/70 transition-colors hover:border-accent/50 hover:text-accent active:scale-95"
              >
                <X size={16} strokeWidth={2.2} />
              </button>
            </div>
          </Container>
        </div>

        {/* onExitComplete resets scroll while the screen is blank —
            the visitor never sees the new project at the old offset. */}
        <AnimatePresence
          mode="wait"
          onExitComplete={() => scrollRef.current?.scrollTo({ top: 0 })}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="pb-24 pt-10 md:pt-16"
          >
            <Container>
              <h3 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-7xl">
                {project.title}
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
                {[project.year, project.discipline].filter(Boolean).map((m) => (
                  <span key={m}>{m}</span>
                ))}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-opacity hover:opacity-70"
                  >
                    Live site ↗
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-opacity hover:opacity-70"
                  >
                    Source ↗
                  </a>
                )}
              </div>

              <CaseCover project={project} />

              <p className="mt-12 max-w-[65ch] text-base leading-[1.8] text-ink/80 md:text-lg">
                {project.description || project.oneLiner}
              </p>

              {project.highlights.length > 0 && (
                <div className="mt-14 max-w-[65ch]">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/45">
                    How it&apos;s built
                  </h4>
                  <ol className="mt-5">
                    {project.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-hairline py-4 last:border-b"
                      >
                        <span className="pt-0.5 font-mono text-[11px] text-accent">
                          {pad(i + 1)}
                        </span>
                        <p className="text-[15px] leading-relaxed text-ink/75">{h}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {project.tech.length > 0 && (
                <div className="mt-12 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-ink/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={onNext}
                className="group mt-20 flex w-full items-center justify-between gap-4 border-t border-hairline pt-7 text-left"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
                  Next — {pad((index + 1) % projects.length + 1)}
                </span>
                <span className="flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent md:text-4xl">
                  {nextProject.title}
                  <ArrowUpRight
                    size={22}
                    aria-hidden="true"
                    className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </span>
              </button>
            </Container>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ───────────────────────────────────────────────────────────── */

function Projects() {
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [visited, setVisited] = useState<Set<string>>(() => new Set());
  const listRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 26, stiffness: 300, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 26, stiffness: 300, mass: 0.5 });

  /* Velocity skew — the list has mass: tilts with scroll speed,
     springs back to straight. */
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-1600, 1600], [-1.4, 1.4]);
  const skew = useSpring(skewRaw, { stiffness: 90, damping: 25, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const open = (i: number) => {
    setHovered(null);
    setOpenIndex(i);
    setVisited((prev) => {
      if (prev.has(projects[i].id)) return prev;
      const next = new Set(prev);
      next.add(projects[i].id);
      return next;
    });
  };

  /* Terminal bridge — `work n` in the shell opens case study n here. */
  useEffect(() => {
    const openFromTerminal = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (typeof i !== "number" || !projects[i]) return;
      setHovered(null);
      setOpenIndex(i);
      setVisited((prev) => {
        if (prev.has(projects[i].id)) return prev;
        const next = new Set(prev);
        next.add(projects[i].id);
        return next;
      });
    };
    window.addEventListener("portfolio:open-project", openFromTerminal);
    return () => window.removeEventListener("portfolio:open-project", openFromTerminal);
  }, []);

  const close = useCallback(() => {
    setOpenIndex(null);
    setHovered(null);
  }, []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % projects.length)),
    []
  );

  const hoveredProject =
    hovered !== null && openIndex === null ? projects[hovered] : null;

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="font-display text-5xl font-semibold uppercase tracking-tight text-ink md:text-6xl"
          >
            Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="hidden pb-1.5 text-right font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40 md:block"
          >
            {pad(projects.length)} works · {visited.size} viewed
          </motion.p>
        </div>

        <motion.div
          ref={listRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHovered(null)}
          style={reduced ? undefined : { skewY: skew }}
          className="relative"
        >
          {projects.map((project, i) => (
            <Row
              key={project.id}
              project={project}
              index={i}
              visited={visited.has(project.id)}
              onOpen={() => open(i)}
              onEnter={() => setHovered(i)}
            />
          ))}

          {/* The focused visual — the work floats up to meet your cursor */}
          {!reduced && (
            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  key={hoveredProject.id}
                  style={{ x: springX, y: springY }}
                  initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: -1 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: -1 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
                >
                  <div className="w-72 -translate-x-1/2 -translate-y-[115%]">
                    <div className="relative aspect-[16/10] overflow-hidden border border-hairline bg-raised shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)]">
                      <PreviewFrame project={hoveredProject} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </motion.div>
      </Container>

      <AnimatePresence>
        {openIndex !== null && (
          <CaseStudy index={openIndex} onClose={close} onNext={next} />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;