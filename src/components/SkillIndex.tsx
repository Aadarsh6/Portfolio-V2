import type { PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";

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

/* Spotlight position — written as CSS vars; the gradient is soft
   enough at 6% opacity that no smoothing is needed. Touch ignores. */
function trackPointer(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType === "touch") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

const SPOT =
  "radial-gradient(360px circle at var(--x, 50%) var(--y, 50%), black, transparent 70%)";

/* Word lock — the four corner brackets are the site's targeting motif
   (logo, cursor, plates). They fade in around the hovered word. */
const BRACKETS = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
];

function ToolWord({
  item,
  index,
  reduced,
}: {
  item: string;
  index: number;
  reduced: boolean;
}) {
  if (reduced) {
    return (
      <li className="font-mono text-[13px] uppercase tracking-[0.14em] text-ink/60">
        {item}
      </li>
    );
  }

  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.35, delay: index * 0.03, ease: EASE },
        },
      }}
    >
      <span
        data-cursor="link"
        className="group/word relative inline-block cursor-default px-1.5 py-0.5 font-mono text-[13px] uppercase tracking-[0.14em] text-ink/60 transition-all duration-200 hover:-translate-y-[0.12em] hover:text-accent hover:tracking-[0.22em]"
      >
        {item}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-0.5 -inset-y-1 opacity-0 transition-opacity duration-200 group-hover/word:opacity-100"
        >
          {BRACKETS.map((pos) => (
            <span
              key={pos}
              className={`absolute h-2 w-2 border-accent ${pos}`}
            />
          ))}
        </span>
      </span>
    </motion.li>
  );
}

function SkillIndex({ groups }: SkillIndexProps) {
  const reduced = useReducedMotion();

  return (
    <div className="group/list border-t border-hairline">
      {groups.map((group, gi) => (
        <div key={group.category} className="border-b border-hairline last:border-b-0">
          {/* Dimming sits on the row wrapper so it never fights the
              word-level reveal below it. */}
          <motion.div
            variants={
              reduced
                ? undefined
                : { hidden: {}, show: { transition: { staggerChildren: 0.04 } } }
            }
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            onPointerMove={trackPointer}
            className="group/row relative grid gap-4 py-7 transition-opacity duration-300 group-hover/list:opacity-45 hover:!opacity-100 md:grid-cols-[17rem_1fr] md:gap-10 md:py-9"
          >
            {/* The lamp — accent glow tracking the cursor inside this row */}
            {!reduced && (
              <span
                aria-hidden="true"
                style={{ maskImage: SPOT, WebkitMaskImage: SPOT }}
                className="pointer-events-none absolute -inset-x-4 inset-y-0 bg-accent opacity-0 transition-opacity duration-300 group-hover/row:opacity-[0.06]"
              />
            )}

            <div className="relative flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-accent">{pad(gi + 1)}</span>
              <div>
                <h3 className="font-mono text-[12px] uppercase tracking-[0.22em] text-ink/70">
                  {group.category}
                </h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
                  {pad(group.items.length)} tools
                </p>
              </div>
            </div>

            <ul className="relative flex flex-wrap content-start gap-x-4 gap-y-2.5">
              {group.items.map((item, i) => (
                <ToolWord key={item} item={item} index={i} reduced={!!reduced} />
              ))}
            </ul>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export default SkillIndex;