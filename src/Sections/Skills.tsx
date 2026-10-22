import { motion } from "framer-motion";
import { skills } from "../Data/Skils";
import SkillIndex from "../components/SkillIndex";
import Container from "../components/Ui/Container";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Skills() {
  const totalTools = skills.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="font-display text-5xl font-semibold uppercase tracking-tight text-ink md:text-6xl"
          >
            Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="hidden pb-1.5 text-right font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40 md:block"
          >
            {pad(skills.length)} groups · {totalTools} tools
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="mb-10 max-w-[52ch] text-[15px] leading-relaxed text-ink/70 md:text-base"
        >
          What I reach for, from interface to deployment. The filled
          segments mark every tool that shows up in the five works below.
        </motion.p>

        <SkillIndex groups={skills} />
      </Container>
    </section>
  );
}

export default Skills;