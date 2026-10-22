import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Container from "../components/Ui/Container";
import { projects } from "../Data/Project";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Optional portrait. Set a path like "/about/portrait.jpg" and it appears
   above the checklist. Leave null and the section stays text-first.
   Broken paths hide themselves. */
const PORTRAIT: string | null = null;

const STATEMENT =
  "I care most about the parts of a product that have to be provably right.";

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

// Edit the notes so each one matches something you actually built.
const CHECKS = [
  { title: "Idempotent webhooks", note: "A retried event never runs twice." },
  { title: "Wrong-key tests", note: "Bad input fails loudly and safely." },
  { title: "Error states", note: "The screens nobody demos get built." },
  { title: "Redaction", note: "Sensitive data stays out of prompts." },
  { title: "Verification", note: "AI output is checked before it's shown." },
  { title: "Fallbacks", note: "A degraded answer beats a blank page." },
];

const STATS: { to?: number; pad?: number; suffix?: string; text?: string; label: string }[] = [
  { to: 2, suffix: "+", label: "Years building" },
  { to: 10, suffix: "+", label: "Projects shipped" },
  { to: 3, pad: 2, label: "Platforms: web, browser, terminal" },
  { text: "Delhi", label: "Based in India" },
];

/* The one orchestrated moment: the statement lights up word by word
   as you scroll through it. */
function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block" aria-hidden="true">
      {word}
    </motion.span>
  );
}

function Statement({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.5"],
  });
  const words = STATEMENT.split(" ");
  const size =
    "font-display text-[clamp(2rem,5.2vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink";

  if (reduced) return <p className={`max-w-5xl ${size}`}>{STATEMENT}</p>;

  return (
    <p ref={ref} aria-label={STATEMENT} className={`max-w-5xl ${size}`}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.6 / words.length);
        return <Word key={i} word={w} range={[start, end]} progress={scrollYProgress} />;
      })}
    </p>
  );
}

function CountUp({
  to,
  pad = 0,
  suffix = "",
  reduced,
}: {
  to: number;
  pad?: number;
  suffix?: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduced) return;
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.2,
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(reduced ? to : n).padStart(pad, "0")}
      {suffix}
    </span>
  );
}

function Tick({ delay }: { delay: number }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeOpacity="0.35" />
      <motion.path
        d="M5.5 10.5l3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.45, delay, ease: EASE }}
      />
    </svg>
  );
}

function About() {
  const reduced = !!useReducedMotion();
  const [portraitBroken, setPortraitBroken] = useState(false);
  const showPortrait = !!PORTRAIT && !portraitBroken;
  const count = projects.length;
  const countWord = NUMBER_WORDS[count] ?? String(count);

  return (
    <section id="about" className="relative py-24 md:py-32">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="font-display text-5xl font-semibold uppercase tracking-tight text-ink md:text-6xl"
          >
            About
          </motion.h2>
          <p className="hidden pb-1.5 text-right font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55 md:block">
            Full-stack developer, Delhi
          </p>
        </div>

        <Statement reduced={reduced} />

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="max-w-[58ch] text-[15px] leading-[1.85] text-ink/75 md:col-span-6 md:text-base"
          >
            <p>
              I&apos;m Aadarsh Mishra, a full-stack developer from Delhi. The{" "}
              {countWord} works on this page run from peer-to-peer encryption
              in the terminal to AI products that verify their own outputs.
              Different stacks, same habit: I sweat the unglamorous middle.
            </p>
            <p className="mt-5">
              Lately I&apos;ve been going deeper where AI meets real
              infrastructure: the guardrails, not the demo. The principle
              underneath it all is that if it can&apos;t survive a bad day in
              production, it isn&apos;t finished.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="md:col-span-6 lg:col-span-5 lg:col-start-8"
          >
            {showPortrait && (
              <div className="mb-8">
                <div className="relative aspect-[4/5] overflow-hidden border border-hairline bg-raised">
                  <img
                    src={PORTRAIT!}
                    alt="Portrait of Aadarsh Mishra"
                    onError={() => setPortraitBroken(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}

            <div className="border border-hairline">
              <div className="flex items-baseline justify-between gap-4 border-b border-hairline px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-ink/80">Before I call it finished</span>
                <span className="text-ink/55">{CHECKS.length} checks</span>
              </div>
              <ul>
                {CHECKS.map((c, i) => (
                  <li
                    key={c.title}
                    className="flex gap-4 border-b border-hairline px-5 py-4 last:border-b-0"
                  >
                    <Tick delay={0.2 + i * 0.12} />
                    <div>
                      <p className="text-[15px] font-medium text-ink">{c.title}</p>
                      <p className="mt-0.5 text-[14px] leading-snug text-ink/65">{c.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 md:mt-24">
          {STATS.map((s) => (
            <div key={s.label} className="border-t border-hairline pt-5">
              <p className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                {s.to !== undefined ? (
                  <CountUp to={s.to} pad={s.pad} suffix={s.suffix} reduced={reduced} />
                ) : (
                  s.text
                )}
              </p>
              <p className="mt-2 max-w-[22ch] font-mono text-[11px] uppercase leading-snug tracking-[0.12em] text-ink/55">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default About;