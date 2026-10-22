import type { PointerEvent } from "react";
import { motion } from "framer-motion";
import {
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiNextdotjs,
  SiNodedotjs, SiGit, SiGithub, SiFigma, SiRedux, SiGraphql,
  SiMongodb, SiPostgresql, SiDocker, SiVite, SiHtml5, SiCss,
  SiSass, SiExpress, SiFirebase, SiVercel, SiPrisma, SiPostman,
  SiWebrtc, SiSolana, SiPython, SiRust, SiStripe, SiRedis,
} from "react-icons/si";
import type { IconType } from "react-icons";

interface SkillGroup {
  category: string;
  items: string[];
}

interface SkillIndexProps {
  groups: SkillGroup[];
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ICON_MAP: Record<string, IconType> = {
  react: SiReact, typescript: SiTypescript, javascript: SiJavascript,
  tailwindcss: SiTailwindcss, nextjs: SiNextdotjs, nodejs: SiNodedotjs,
  git: SiGit, github: SiGithub, figma: SiFigma, redux: SiRedux,
  graphql: SiGraphql, mongodb: SiMongodb, postgresql: SiPostgresql,
  docker: SiDocker, vite: SiVite, html5: SiHtml5, css3: SiCss,
  sass: SiSass, express: SiExpress, firebase: SiFirebase,
  vercel: SiVercel, prisma: SiPrisma, postman: SiPostman,
  webrtc: SiWebrtc, solana: SiSolana, python: SiPython, rust: SiRust,
  stripe: SiStripe, redis: SiRedis,
};

function getIcon(label: string): IconType | null {
  return ICON_MAP[label.toLowerCase().replace(/[^a-z0-9]/g, "")] ?? null;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

// Soft accent spotlight that follows the pointer inside a row.
function trackPointer(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType === "touch") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

const MASK = "radial-gradient(340px circle at var(--x, 50%) var(--y, 50%), black, transparent 70%)";

function SkillIndex({ groups }: SkillIndexProps) {
  return (
    <div className="group/list border-t border-hairline">
      {groups.map((group, gi) => (
        <motion.div
          key={group.category}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: gi * 0.05, ease: EASE }}
          className="border-b border-hairline"
        >
          {/* Dimming lives on the inner div so it never fights the reveal above. */}
          <div
            onPointerMove={trackPointer}
            className="group/row relative grid gap-5 py-8 transition-opacity duration-300 group-hover/list:opacity-45 hover:!opacity-100 md:grid-cols-[17rem_1fr] md:gap-10 md:py-10"
          >
            <span
              aria-hidden="true"
              style={{ maskImage: MASK, WebkitMaskImage: MASK }}
              className="pointer-events-none absolute -inset-x-4 inset-y-0 bg-accent opacity-0 transition-opacity duration-300 group-hover/row:opacity-[0.08]"
            />

            <div className="relative flex items-baseline gap-4 md:flex-col md:gap-2">
              <span className="font-mono text-[11px] text-accent">{pad(gi + 1)}</span>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                {group.category}
              </h3>
              <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55 md:ml-0">
                {pad(group.items.length)} tools
              </span>
            </div>

            <ul className="relative flex flex-wrap content-start gap-2.5">
              {group.items.map((item) => {
                const Icon = getIcon(item);
                return (
                  <li key={item}>
                    <span
                      data-cursor="link"
                      className="group/chip inline-flex items-center gap-2.5 rounded-full border border-hairline bg-paper/50 px-4 py-2 text-[14px] text-ink/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-ink"
                    >
                      {Icon ? (
                        <Icon
                          aria-hidden="true"
                          className="h-[18px] w-[18px] text-ink/55 transition-colors duration-300 group-hover/chip:text-accent"
                        />
                      ) : (
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink/30 transition-colors duration-300 group-hover/chip:bg-accent" />
                      )}
                      {item}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default SkillIndex;