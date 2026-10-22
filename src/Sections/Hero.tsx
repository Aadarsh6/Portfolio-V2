import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import Container from "../components/Ui/Container";
import BlueprintField from "../components/Ui/BlueprintField";
import { projects } from "../Data/Project";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const NAME_1 = "Aadarsh".split("");
const NAME_2 = "Mishra".split("");

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

// Your original size, kept on purpose.
const NAME_SIZE =
  "text-[clamp(3.1rem,13vw,10.5rem)] leading-[0.94] tracking-[-0.02em]";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* Mount rise on the outer span; the SLOT keeps stable geometry for
   repulsion math; the LETTER is what moves. */
function Letter({
  char,
  delay,
  reduced,
}: {
  char: string;
  delay: number;
  reduced: boolean;
}) {
  return (
    <motion.span
      initial={reduced ? undefined : { y: "115%" }}
      animate={reduced ? undefined : { y: "0%" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      className="inline-block"
    >
      <span data-slot className="inline-block">
        <span
          data-letter
          className="inline-block will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {char}
        </span>
      </span>
    </motion.span>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [time, setTime] = useState("--:--:--");
  const [settled, setSettled] = useState(false);

  // Live Delhi clock.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Unclip the name after entrance so repelled letters can roam.
  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // Letters flee the pointer and spring back.
  // Mouse/pen follows the cursor; touch gets a brief push where you tap.
  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const slots = Array.from(section.querySelectorAll<HTMLElement>("[data-slot]"));
    const letters = Array.from(section.querySelectorAll<HTMLElement>("[data-letter]"));
    if (slots.length === 0) return;

    const RADIUS = 130;
    const FORCE = 30;

    let raf = 0;
    let releaseTimer = 0;
    let mx = -9999;
    let my = -9999;

    const reset = () => {
      mx = -9999;
      my = -9999;
      letters.forEach((el) => (el.style.transform = ""));
    };

    const paint = () => {
      raf = 0;
      slots.forEach((slot, i) => {
        const el = letters[i];
        if (!el) return;
        const r = slot.getBoundingClientRect();
        const dx = r.left + r.width / 2 - mx;
        const dy = r.top + r.height / 2 - my;
        const dist = Math.hypot(dx, dy);
        if (dist < RADIUS && dist > 0.01) {
          const f = (1 - dist / RADIUS) * FORCE;
          el.style.transform = `translate(${(dx / dist) * f}px, ${(dy / dist) * f}px)`;
        } else {
          el.style.transform = "";
        }
      });
    };

    const schedule = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "touch") schedule(e);
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      schedule(e);
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(reset, 420);
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") reset();
    };

    section.addEventListener("pointermove", move);
    section.addEventListener("pointerdown", down);
    section.addEventListener("pointerleave", leave);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerdown", down);
      section.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(releaseTimer);
    };
  }, [reduced]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const nameDrift = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const count = projects.length;
  const countWord = NUMBER_WORDS[count] ?? String(count);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      <BlueprintField />

      <Container className="relative z-10 flex flex-1 flex-col pb-8 pt-28 md:pt-32">
        <motion.div
          initial={reduced ? undefined : { opacity: 0 }}
          animate={reduced ? undefined : { opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70"
        >
          <span className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!reduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Full-stack developer · Open to work
          </span>
          <span className="tabular-nums text-ink/60">Delhi, IN — {time} IST</span>
        </motion.div>

        <div className="flex-1" />

        <motion.h1
          aria-label="Aadarsh Mishra"
          style={reduced ? undefined : { y: nameDrift }}
          className="font-display font-semibold uppercase"
        >
          <span
            aria-hidden="true"
            className={`block ${settled ? "overflow-visible" : "overflow-hidden"}`}
          >
            <span className={`block ${NAME_SIZE} text-ink`}>
              {NAME_1.map((c, i) => (
                <Letter key={i} char={c} delay={0.15 + i * 0.035} reduced={!!reduced} />
              ))}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`mt-[0.4vw] ml-[6vw] block md:ml-[11vw] ${
              settled ? "overflow-visible" : "overflow-hidden"
            }`}
          >
            <span className={`block ${NAME_SIZE} text-accent`}>
              {NAME_2.map((c, i) => (
                <Letter key={i} char={c} delay={0.4 + i * 0.035} reduced={!!reduced} />
              ))}
            </span>
          </span>
        </motion.h1>

        {/* Pitch left, actions right on desktop; stacked on mobile */}
        <div className="mt-8 flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-10">
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease: EASE }}
            className="max-w-md text-[15px] leading-relaxed text-ink/75 md:text-base"
          >
            I take products from idea to deployment: interface, API, database,
            and everything after. {countWord} of them are on this page.
          </motion.p>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
            className="flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            {/* bg-ink + text-paper flips with the theme, so it's always legible */}
            <a
              href="#projects"
              className={`group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-paper transition-opacity hover:opacity-85 ${FOCUS}`}
            >
              See the work
              <ArrowDown
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href="/Aadarsh_Mishra_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[14px] font-medium text-ink/80 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent ${FOCUS}`}
            >
              Resume ↗
            </a>
            <a
              href="mailto:aadarshakmishra16@gmail.com"
              className={`font-mono text-[13px] text-ink/70 transition-colors hover:text-accent ${FOCUS}`}
            >
              aadarshakmishra16@gmail.com
            </a>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={reduced ? undefined : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.05 }}
        className="relative z-10 border-t border-hairline"
      >
        <Container className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 font-mono text-[11px] uppercase tracking-[0.08em]">
          {projects.map((p, i) => (
            <a key={p.id} href="#projects" className={`group ${FOCUS}`}>
              <span className="text-ink/50 transition-colors group-hover:text-accent">
                {pad(i + 1)}
              </span>{" "}
              <span className="text-ink/75 transition-colors group-hover:text-ink">
                {p.title}
              </span>
            </a>
          ))}
          <span className="ml-auto hidden items-center gap-2.5 md:flex" aria-hidden="true">
            <span className="text-ink/55">Scroll</span>
            <span className="relative h-8 w-px overflow-hidden bg-hairline">
              {!reduced && (
                <motion.span
                  className="absolute left-0 top-0 h-3 w-px bg-accent"
                  animate={{ y: [-12, 32] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </span>
          </span>
        </Container>
      </motion.div>
    </section>
  );
}

export default Hero;