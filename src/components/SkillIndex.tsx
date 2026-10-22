import { motion, useReducedMotion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects } from "../Data/Project";

interface SkillGroup {
  category: string;
  items: string[];
}

interface SkillIndexProps {
  groups: SkillGroup[];
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* Which tools do the five real works actually use? Derived, not
   hand-authored — the meters are honest. */
function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}
const USED = new Set(
  projects.flatMap((p) => p.tech.map(normalize)),
);

function isUsed(item: string) {
  return USED.has(normalize(item));
}

/* The meter — one segment per tool. Used = accent, known = quiet.
   Each row animates its own fill once, on first view, left to right. */
function GroupRow({
  group,
  index,
  reduced,
}: {
  group: SkillGroup;
  index: number;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [filled, setFilled] = useState(reduced);

  useEffect(() => {
    if (reduced || !inView) return;
    // Stagger rows so the panel "boots" top to bottom.
    const start = 300 + index * 140;
    const usedIndices = group.items
      .map((item, i) => (isUsed(item) ? i : -1))
      .filter((i) => i >= 0);
    const timers = usedIndices.map((i) =>
      setTimeout(() => setFilled(true), start + i * 70),
    );
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: EASE }}
      className="border-b border-hairline last:border-b-0"
    >
      <div ref={ref} className="grid items-center gap-x-10 gap-y-4 py-7 md:grid-cols-[17rem_1fr] md:py-8">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] text-accent">{pad(index + 1)}</span>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
              {group.category}
            </h3>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
              {pad(group.items.filter(isUsed).length)}/{pad(group.items.length)} in the works
            </p>
          </div>
        </div>

        <div>
          {/* Segments */}
          <div
            className="flex flex-wrap items-center gap-[5px]"
            role="img"
            aria-label={`${group.category}: ${group.items.filter(isUsed).length} of ${group.items.length} tools appear across the five featured works`}
          >
            {group.items.map((item, i) => {
              const used = isUsed(item);
              const on = used && filled;
              return (
                <motion.span
                  key={item}
                  title={item}
                  className={`h-2 w-8 shrink-0 border ${
                    on
                      ? "border-accent/50 bg-accent"
                      : used
                        ? "border-accent/40 bg-accent/20"
                        : "border-hairline bg-transparent"
                  }`}
                  initial={false}
                  animate={on ? { scaleX: [0.4, 1] } : {}}
                  transition={{ duration: 0.3, ease: EASE }}
                  style={{ transformOrigin: "left center" }}
                  {...(i === 0 ? {} : {})}
                />
              );
            })}
          </div>

          {/* The tools themselves — fully readable, hoverable */}
          <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5">
            {group.items.map((item) => (
              <li
                key={item}
                data-cursor="link"
                className="cursor-default font-mono text-[12px] uppercase tracking-[0.14em] text-ink/55 transition-colors duration-300 hover:text-accent"
              >
                {item}
                {isUsed(item) && (
                  <span aria-hidden="true" className="ml-1.5 inline-block h-1 w-1 rounded-full bg-accent align-middle" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function SkillIndex({ groups }: SkillIndexProps) {
  const reduced = useReducedMotion();

  return (
    <div className="border-t border-hairline">
      {groups.map((group, gi) => (
        <GroupRow key={group.category} group={group} index={gi} reduced={!!reduced} />
      ))}
    </div>
  );
}

export default SkillIndex;