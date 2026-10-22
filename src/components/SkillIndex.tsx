import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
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

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const USED = new Set(projects.flatMap((p) => p.tech.map(normalize)));

function isUsed(item: string) {
  return USED.has(normalize(item));
}

function usedIn(item: string) {
  return projects.filter((p) =>
    p.tech.some((t) => normalize(t) === normalize(item)),
  );
}

/* One row: header, meter, names, and the live readout. Hovering a
   name OR its segment lights both and answers with the projects. */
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
  const [active, setActive] = useState<string | null>(null);

  /* Boot pass — meters fill segment by segment, once, top to bottom. */
  useEffect(() => {
    if (reduced || !inView) return;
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

  const activeProjects = active ? usedIn(active) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: EASE }}
      className="border-b border-hairline last:border-b-0"
    >
      <div
        ref={ref}
        className="grid items-center gap-x-10 gap-y-4 py-7 md:grid-cols-[17rem_1fr] md:py-8"
      >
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
          {/* Segments — the hover map. Height via classes (hover pops it
              up), boot pop via framer scaleX — different properties, no
              transform conflict. */}
          <div className="flex flex-wrap items-center gap-[5px]" aria-hidden="true">
            {group.items.map((item) => {
              const used = isUsed(item);
              const on = used && filled;
              const isActive = active === item;
              return (
                <motion.span
                  key={item}
                  onMouseEnter={() => setActive(item)}
                  onMouseLeave={() => setActive(null)}
                  initial={false}
                  animate={on ? { scaleX: [0.4, 1] } : {}}
                  transition={{ duration: 0.3, ease: EASE }}
                  style={{ transformOrigin: "left center" }}
                  className={`h-2.5 w-8 shrink-0 cursor-default border transition-[height,border-color,background-color] duration-200 ${
                    isActive
                      ? "h-3.5 border-accent bg-accent"
                      : on
                        ? "border-accent/50 bg-accent"
                        : used
                          ? "border-accent/40 bg-accent/25"
                          : "border-hairline bg-transparent"
                  }`}
                />
              );
            })}
          </div>

          {/* The tools — fully readable, hover drives the same state */}
          <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5">
            {group.items.map((item) => (
              <li
                key={item}
                data-cursor="link"
                onMouseEnter={() => setActive(item)}
                onMouseLeave={() => setActive(null)}
                className={`cursor-default font-mono text-[12px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  active === item ? "text-accent" : "text-ink/55"
                }`}
              >
                {item}
                {isUsed(item) && (
                  <span
                    aria-hidden="true"
                    className={`ml-1.5 inline-block h-1 w-1 rounded-full align-middle transition-colors duration-200 ${
                      active === item ? "bg-accent" : "bg-accent/50"
                    }`}
                  />
                )}
              </li>
            ))}
          </ul>

          {/* The answer — always one line tall so nothing shifts */}
          <p className="mt-3 min-h-[1.1rem] font-mono text-[11px] tracking-[0.06em]">
            {active ? (
              <>
                <span className="text-accent">{active}</span>
                <span className="text-ink/40"> → </span>
                <span className="text-ink/70">
                  {activeProjects.length > 0
                    ? activeProjects.map((p) => p.title).join(" · ")
                    : "not in the current five"}
                </span>
              </>
            ) : (
              <span className="text-ink/30">
                hover a tool — see where it shipped
              </span>
            )}
          </p>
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