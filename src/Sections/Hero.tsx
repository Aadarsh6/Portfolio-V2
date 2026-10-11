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

/* One letter of the monument. Outer span does the mount rise
   (framer owns its transform); inner span does hover lift + color
   (CSS owns its transform) — nested so they never fight. */
function Letter({
  char,
  delay,
  reduced,
  hoverClass,
}: {
  char: string;
  delay: number;
  reduced: boolean;
  hoverClass: string;
}) {
  return (
    <motion.span
      initial={reduced ? undefined : { y: "115%" }}
      animate={reduced ? undefined : { y: "0%" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      className="inline-block"
    >
      <span
        className={`inline-block transition-all duration-200 ease-out ${hoverClass}`}
      >
        {char}
      </span>
    </motion.span>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [time, setTime] = useState("--:--:--");

  // Live Delhi clock — real data, alive every second.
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
        {/* Meta line — plain, informative, one side real and ticking */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0 }}
          animate={reduced ? undefined : { opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45"
        >
          <span>Full-stack developer</span>
          <span className="tabular-nums">
            Delhi, IN — {time} IST
          </span>
        </motion.div>

        <div className="flex-1" />

        {/* The name — poster scale, MISHRA in oxblood, letters reactive */}
        <motion.h1
          aria-label="Aadarsh Mishra"
          style={reduced ? undefined : { y: nameDrift }}
          className="font-display font-semibold uppercase"
        >
          <span aria-hidden="true" className="block overflow-hidden">
            <span className="block text-[clamp(3.1rem,13vw,10.5rem)] leading-[0.94] tracking-[-0.02em] text-ink">
              {NAME_1.map((c, i) => (
                <Letter
                  key={i}
                  char={c}
                  delay={0.15 + i * 0.035}
                  reduced={!!reduced}
                  hoverClass="hover:-translate-y-[0.06em] hover:text-accent"
                />
              ))}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="mt-[0.4vw] block overflow-hidden ml-[6vw] md:ml-[11vw]"
          >
            <span className="block text-[clamp(3.1rem,13vw,10.5rem)] leading-[0.94] tracking-[-0.02em] text-accent">
              {NAME_2.map((c, i) => (
                <Letter
                  key={i}
                  char={c}
                  delay={0.4 + i * 0.035}
                  reduced={!!reduced}
                  hoverClass="hover:-translate-y-[0.06em] hover:text-ink"
                />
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
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 text-[15px] font-medium text-ink"
          >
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
        </motion.div>
      </Container>

      {/* Works strip — the evidence, along the bottom edge */}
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