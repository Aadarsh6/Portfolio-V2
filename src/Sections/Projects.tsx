/* Ghost numerals — outlined plate indexes behind the Work titles */
.ghost-numeral {
  color: transparent;
  -webkit-text-stroke: 1.5px color-mix(in srgb, var(--ink) 14%, transparent);
}
@supports not (-webkit-text-stroke: 1px black) {
  .ghost-numeral {
    color: color-mix(in srgb, var(--ink) 8%, transparent);
  }
}import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "../Data/Project";
import Container from "../components/Ui/Container";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* Viewfinder brackets — the site's targeting motif (logo, cursor, now
   the plates): accent corner ticks that lock onto a work on hover. */
const BRACKETS = [
  "left-0 top-0 -translate-x-1.5 -translate-y-1.5 border-l border-t",
  "right-0 top-0 translate-x-1.5 -translate-y-1.5 border-r border-t",
  "bottom-0 left-0 -translate-x-1.5 translate-y-1.5 border-b border-l",
  "bottom-0 right-0 translate-x-1.5 translate-y-1.5 border-b border-r",
];

/* Typographic cover — fallback when there's no screenshot. Title set
   large, discipline + year as the meta line. Reads as a deliberate
   editorial plate, never as an error state. */
function TypographicCover({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10">
      <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">
        <span>{project.discipline}</span>
        <span>{project.year || "TBD"}</span>
      </div>
      <p
        className={`font-display font-semibold uppercase tracking-tight text-ink/85 ${
          large ? "text-4xl md:text-7xl" : "text-3xl md:text-5xl"
        }`}
      >
        {project.title}
      </p>
      <p className="max-w-[40ch] text-sm leading-relaxed text-ink/50">
        {project.oneLiner}
      </p>
    </div>
  );
}

/* Media plate — framed screenshot with scroll parallax. The image
   sits in a wrapper taller than the frame and drifts ±6% against the
   scroll. Brackets live OUTSIDE the clipped frame so they can overhang
   the edge; hover zoom lives on the img (CSS), parallax on the wrapper
   (framer) — separate elements, transforms never fight. */
function MediaPlate({
  project,
  reduced,
  onOpen,
}: {
  project: Project;
  reduced: boolean;
  onOpen: () => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [broken, setBroken] = useState(false);
  const hasImage = !!project.coverImage && !broken;

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div
      ref={frameRef}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} case study`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      data-cursor="view"
      className="group relative aspect-[16/10] w-full cursor-pointer"
    >
      {BRACKETS.map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`absolute z-10 h-3.5 w-3.5 border-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${pos}`}
        />
      ))}

      <div className="absolute inset-0 overflow-hidden border border-hairline bg-raised transition-colors duration-300 group-hover:border-accent/40">
        {hasImage ? (
          <motion.div
            style={reduced ? undefined : { y }}
            className="absolute inset-x-0 bottom-[-8%] top-[-8%]"
          >
            <img
              src={project.coverImage}
              alt={`${project.title} — interface`}
              onError={() => setBroken(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        ) : (
          <TypographicCover project={project} />
        )}
      </div>
    </div>
  );
}

/* One work plate — the alternating row. */
function Plate({
  project,
  index,
  reduced,
  onOpen,
}: {
  project: Project;
  index: number;
  reduced: boolean;
  onOpen: () => void;
}) {
  const flipped = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="grid items-center gap-8 border-t border-hairline py-14 md:grid-cols-12 md:gap-12 md:py-20"
    >
      {/* Text column — isolate keeps the ghost numeral trapped behind */}
      <div className={`relative isolate md:col-span-5 ${flipped ? "md:order-2" : "md:order-1"}`}>
        <span
          aria-hidden="true"
          className="ghost-numeral pointer-events-none absolute -top-9 right-0 -z-10 hidden select-none font-display text-[clamp(5.5rem,7vw,7.5rem)] font-semibold leading-none md:block"
        >
          {pad(index + 1)}
        </span>

        <div className="flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="text-accent">{pad(index + 1)}</span>
          {project.year && <span className="text-ink/40">{project.year}</span>}
          <span className="text-ink/40">{project.discipline}</span>
        </div>

        <button
          onClick={onOpen}
          className="group mt-3 block text-left"
          aria-label={`Open ${project.title} case study`}
        >
          <h3 className="font-display text-4xl font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent md:text-6xl">
            {project.title}
          </h3>
        </button>

        <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-ink/65">
          {project.oneLiner}
        </p>

        {project.tech.length > 0 && (
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/45">
            {project.tech.slice(0, 5).join(" / ")}
            {project.tech.length > 5 ? " / …" : ""}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            onClick={onOpen}
            className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-ink transition-colors hover:text-accent"
          >
            Case study
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-ink/60 transition-colors hover:text-accent"
            >
              Live site ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source on GitHub`}
              className="text-ink/45 transition-colors hover:text-ink"
            >
              <SiGithub size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Image column */}
      <div className={`md:col-span-7 ${flipped ? "md:order-1" : "md:order-2"}`}>
        <MediaPlate project={project} reduced={reduced} onOpen={onOpen} />
      </div>
    </motion.article>
  );
}

/* Case study overlay — full-screen takeover, curtain up. data-lenis-
   prevent is what lets the wheel actually scroll in here: Lenis
   hijacks wheel events at the window level, and without this flag
   the overlay's scroller never sees them (scrollbar drag still
   worked because that's native). */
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
      if (e.key === "Escape") onClose();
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
        {/* Bar — pinned, always shows the way out */}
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

        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
            onAnimationComplete={() => scrollRef.current?.scrollTo({ top: 0 })}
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

              <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-hairline bg-raised">
                {project.coverImage ? (
                  <img
                    src={project.coverImage}
                    alt={`${project.title} — interface`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <TypographicCover project={project} large />
                )}
              </div>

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

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % projects.length)),
    []
  );

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="font-display text-5xl font-semibold uppercase tracking-tight text-ink md:text-7xl"
          >
            Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="hidden pb-2 text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink/40 md:block"
          >
            {pad(projects.length)} projects —<br />
            full-stack · AI · systems
          </motion.p>
        </div>

        <div>
          {projects.map((project, i) => (
            <Plate
              key={project.id}
              project={project}
              index={i}
              reduced={!!reduced}
              onOpen={() => setOpenIndex(i)}
            />
          ))}
        </div>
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