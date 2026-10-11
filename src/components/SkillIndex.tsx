import { motion } from "framer-motion";
import {
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiNextdotjs,
  SiNodedotjs, SiGit, SiGithub, SiFigma, SiRedux, SiGraphql,
  SiMongodb, SiPostgresql, SiDocker, SiVite, SiHtml5, SiCss,
  SiSass, SiExpress, SiFirebase, SiVercel, SiPrisma, SiPostman,
  SiWebrtc, SiSolana,
} from "react-icons/si";
import type { IconType } from "react-icons";

interface SkillGroup {
  category: string;
  items: string[];
}

interface SkillIndexProps {
  groups: SkillGroup[];
}

const ICON_MAP: Record<string, IconType> = {
  react: SiReact, typescript: SiTypescript, javascript: SiJavascript,
  tailwindcss: SiTailwindcss, nextjs: SiNextdotjs, nodejs: SiNodedotjs,
  git: SiGit, github: SiGithub, figma: SiFigma, redux: SiRedux,
  graphql: SiGraphql, mongodb: SiMongodb, postgresql: SiPostgresql,
  docker: SiDocker, vite: SiVite, html5: SiHtml5, css3: SiCss,
  sass: SiSass, express: SiExpress, firebase: SiFirebase,
  vercel: SiVercel, prisma: SiPrisma, postman: SiPostman,
  webrtc: SiWebrtc, solana: SiSolana,
};

function normalize(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getIcon(label: string): IconType | null {
  return ICON_MAP[normalize(label)] ?? null;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function SkillIndex({ groups }: SkillIndexProps) {
  return (
    <div className="border-t border-hairline">
      {groups.map((group, gi) => (
        <motion.div
          key={group.category}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: gi * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-4 border-b border-hairline py-7 last:border-b-0 md:grid-cols-[13rem_1fr] md:gap-10 md:py-8"
        >
          <div className="flex shrink-0 items-baseline gap-3 md:flex-col md:items-start md:gap-1.5">
            <span className="font-mono text-[11px] text-accent">{pad(gi + 1)}</span>
            <h3 className="font-mono text-[12px] uppercase tracking-[0.22em] text-ink/70">
              {group.category}
            </h3>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-3.5">
            {group.items.map((item) => {
              const Icon = getIcon(item);
              return (
                <li key={item}>
                  <span
                    data-cursor="link"
                    className="group relative inline-flex items-center gap-2 text-[15px] text-ink/65 transition-colors duration-300 hover:text-ink"
                  >
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 text-ink/35 transition-colors duration-300 group-hover:text-accent"
                      />
                    )}
                    {item}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                  </span>
                </li>
              );
            })}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}

export default SkillIndex;