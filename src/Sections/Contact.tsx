import { motion } from "framer-motion";
import { socials } from "../Data/Socials";
import SocialLink from "../components/SocialLink";
import CopyableEmail from "../components/CopyableEmail";
import BlueprintField from "../components/Ui/BlueprintField";
import Container from "../components/Ui/Container";
import { FileText } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <BlueprintField />

      <Container>
        <div className="mb-10 flex items-end justify-between gap-6 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="font-display text-5xl font-semibold uppercase tracking-tight text-ink md:text-6xl"
          >
            Contact
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="hidden pb-1.5 text-right font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40 md:block"
          >
            04 — say hello
          </motion.p>
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
          className="max-w-[16ch] font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-medium leading-[1.08] tracking-tight text-ink"
        >
          Have something to build?
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
          className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/65 md:text-base"
        >
          Open to internships, freelance work, and interesting product
          ideas. If you have a project in mind, this is the fastest way
          to reach me.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          className="mt-12 md:mt-16"
        >
          <CopyableEmail email="aadarshakmishra16@gmail.com" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Available for freelance work
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-6 flex items-center gap-2.5"
        >
          {socials
            .filter((s) => s.icon !== "mail")
            .map((social) => (
              <SocialLink key={social.label} social={social} />
            ))}
        </motion.div>

        <motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: 0.38 }}
  className="mt-7"
>
  <a
    href="/Aadarsh_Mishra_Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 border border-hairline px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
  >
    <FileText size={13} aria-hidden="true" />
    Résumé — PDF
  </a>
</motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/35"
        >
          Based in Delhi, IN — usually replies within 24–48 hrs
        </motion.p>
      </Container>
    </section>
  );
}

export default Contact;