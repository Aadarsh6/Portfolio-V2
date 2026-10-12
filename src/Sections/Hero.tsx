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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* Mount rise on the outer span; the SLOT keeps stable geometry for
   repulsion math; the LETTER is what moves — JS writes its transform,
   the CSS transition makes it elastic. */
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

  const [finePointer] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );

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

  // Magnetic repulsion — letters flee the cursor, spring back on leave.
  useEffect(() => {
    if (reduced || !finePointer) return;
    const section = sectionRef.current;
    if (!section) return;

    const slots = Array.from(
      section.querySelectorAll<HTMLElement>("[data-slot]"),
    );
    const letters = Array.from(
      section.querySelectorAll<HTMLElement>("[data-letter]"),
    );
    if (slots.length === 0) return;

    const RADIUS = 130;
    const FORCE = 30;

    let raf = 0;
    let mx = -9999;
    let my = -9999;

    const paint = () => {
      raf = 0;
      slots.forEach((slot, i) => {
        const el = letters[i];
        if (!el) return;
        // Slot rect is unaffected by the letter's own transform —
        // the flee vector is always computed from true resting position.
        const r = slot.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - mx;
        const dy = cy - my;
        const dist = Math.hypot(dx, dy);
        if (dist < RADIUS && dist > 0.01) {
          const f = (1 - dist / RADIUS) * FORCE;
          el.style.transform = `translate(${(dx / dist) * f}px, ${(dy / dist) * f}px)`;
        } else {
          el.style.transform = "";
        }
      });
    };

    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const leave = () => {
      mx = -9999;
      my = -9999;
      letters.forEach((el) => (el.style.transform = ""));
    };

    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, finePointer]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const nameDrift = useTransform(scrollYProgress, [0, 1], [0, -60]);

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
          className="flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45"
        >
          <span>Full-stack developer</span>
          <span className="tabular-nums">Delhi, IN — {time} IST</span>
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
            <span className="block text-[clamp(3.1rem,13vw,10.5rem)] leading-[0.94] tracking-[-0.02em] text-ink">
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
            <span className="block text-[clamp(3.1rem,13vw,10.5rem)] leading-[0.94] tracking-[-0.02em] text-accent">
              {NAME_2.map((c, i) => (
                <Letter key={i} char={c} delay={0.4 + i * 0.035} reduced={!!reduced} />
              ))}
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 14 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75, ease: EASE }}
          className="mt-7 max-w-md text-[15px] leading-relaxed text-ink/70 md:text-base"
        >
          I take products from idea to deployment — interface, API,
          database, and everything after. Five of them are on this page.
        </motion.p>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"
        >
          <a href="#projects" className="group inline-flex items-center gap-2 text-[15px] font-medium text-ink">
            See the work
            <ArrowDown
              size={15}
              aria-hidden="true"
              className="text-accent transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href="mailto:aadarshakmishra16@gmail.com"
            className="font-mono text-[13px] text-ink/55 transition-colors hover:text-accent"
          >
            aadarshakmishra16@gmail.com
          </a>
          <a
  href="/Aadarsh_Mishra_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="font-mono text-[13px] text-ink/55 transition-colors hover:text-accent"
>
  Resume ↗
</a>
        </motion.div>
      </Container>

      <motion.div
        initial={reduced ? undefined : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.05 }}
        className="relative z-10 border-t border-hairline"
      >
        <Container className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 font-mono text-[11px] uppercase tracking-[0.08em]">
          {projects.map((p, i) => (
            <a key={p.id} href="#projects" className="group">
              <span className="text-ink/35 transition-colors group-hover:text-accent">
                {pad(i + 1)}
              </span>{" "}
              <span className="text-ink/70 transition-colors group-hover:text-ink">
                {p.title}
              </span>
            </a>
          ))}
          <span className="ml-auto hidden items-center gap-2.5 md:flex">
            <span className="text-ink/40">Scroll</span>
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