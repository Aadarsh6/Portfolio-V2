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

/* One feed row. The track is two identical halves — translating the
   whole thing -50% loops seamlessly. Odd rows drift the other way and
   every row gets its own duration so the feed never looks mechanical.
   Hovering a row freezes it for reading. */
function TickerRow({
  group,
  index,
  reduced,
}: {
  group: SkillGroup;
  index: number;
  reduced: boolean;
}) {
  const duration = 42 + index * 6;

  const half = (hidden: boolean) => (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {group.items.map((item) => (
        <li key={item} className="flex items-center gap-8">
          <span className="cursor-default font-mono text-[12px] uppercase tracking-[0.14em] text-ink/55 transition-colors duration-300 hover:text-accent">
            {item}
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/20" />
        </li>
      ))}
    </ul>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: EASE }}
      className="group/ticker flex items-center gap-6 border-b border-hairline py-4 last:border-b-0 md:gap-10 md:py-5"
    >
      <div className="flex w-32 shrink-0 items-baseline gap-3 md:w-44">
        <span className="font-mono text-[11px] text-accent">{pad(index + 1)}</span>
        <h3 className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
          {group.category}
        </h3>
      </div>

      {reduced ? (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink/55"
            >
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div
            className="ticker-track flex w-max group-hover/ticker:[animation-play-state:paused]"
            style={{
              ["--ticker-duration" as string]: `${duration}s`,
              ...(index % 2 === 1 ? { animationDirection: "reverse" } : {}),
            }}
          >
            {half(false)}
            {half(true)}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function SkillIndex({ groups }: SkillIndexProps) {
  const reduced = useReducedMotion();

  return (
    <div className="border-t border-hairline">
      {groups.map((group, gi) => (
        <TickerRow key={group.category} group={group} index={gi} reduced={!!reduced} />
      ))}
    </div>
  );
}

export default SkillIndex;