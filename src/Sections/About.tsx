import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../components/Ui/Container";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Optional portrait. Drop a file at e.g. /about/portrait.jpg and set
   the path — a framed column appears and the text reflows around it.
   Leave it null and the section stays text-first. Broken paths hide
   themselves, same as the project covers. */
const PORTRAIT: string | null = null;

const STATS = [
  { value: "2+", label: "Years building" },
  { value: "10+", label: "Projects shipped" },
  { value: "03", label: "Platforms — web, browser, terminal" },
  { value: "Delhi", label: "Based in, India" },
];

function About() {
  const [portraitBroken, setPortraitBroken] = useState(false);
  const showPortrait = !!PORTRAIT && !portraitBroken;

  return (
    <section id="about" className="relative py-24 md:py-32">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="font-display text-5xl font-semibold uppercase tracking-tight text-ink md:text-6xl"
          >
            About
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="hidden pb-1.5 text-right font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40 md:block"
          >
            01 — full-stack developer
          </motion.p>
        </div>

        <div className={showPortrait ? "grid gap-10 md:grid-cols-12 md:gap-14" : ""}>
          <div className={showPortrait ? "md:col-span-7" : "max-w-[720px]"}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
              className="font-display text-[clamp(1.7rem,3.4vw,2.5rem)] font-medium leading-[1.18] tracking-tight text-ink"
            >
              I care most about the parts of a product that have to be
              provably right.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
              className="mt-6 max-w-[58ch] text-[15px] leading-[1.85] text-ink/70 md:text-base"
            >
              <p>
                I&apos;m Aadarsh Mishra, a full-stack developer from Delhi.
                The five works on this page run from peer-to-peer encryption
                in the terminal to AI products that verify their own
                outputs — different stacks, same habit: I sweat the
                unglamorous middle. Idempotent webhooks. Tests for the
                wrong-key case. Error states nobody demos.
              </p>
              <p className="mt-5">
                Lately I&apos;ve been going deeper where AI meets real
                infrastructure — the guardrails, not the demo: redaction,
                verification, fallbacks. The principle underneath it all:
                if it can&apos;t survive a bad day in production, it
                isn&apos;t finished.
              </p>
            </motion.div>
          </div>

          {PORTRAIT && !portraitBroken && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
              className="md:col-span-5 md:order-2"
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-hairline bg-raised">
                <img
                  src={PORTRAIT}
                  alt="Portrait of Aadarsh Mishra"
                  onError={() => setPortraitBroken(true)}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/35">
                Aadarsh Mishra · Delhi, IN
              </p>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 md:mt-16"
        >
          {STATS.map((item) => (
            <div key={item.label} className="border-t border-hairline pt-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                {item.value}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/40">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default About; 