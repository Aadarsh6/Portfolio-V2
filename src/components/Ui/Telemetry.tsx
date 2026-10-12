import { useEffect, useRef, useState } from "react";

function pad(n: number, len: number) {
  const clamped = Math.max(0, Math.min(n, 10 ** len - 1));
  return String(clamped).padStart(len, "0");
}

/* The instrument rail — a vertical mono readout on the left edge,
   live: cursor position, scroll depth, Delhi time. Extends the
   reticle/brackets identity from the cursor to the whole page. */
function Telemetry() {
  const [fine] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );

  const xRef = useRef<HTMLSpanElement>(null);
  const yRef = useRef<HTMLSpanElement>(null);
  const sRef = useRef<HTMLSpanElement>(null);
  const tRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine) return;

    let raf = 0;
    let mx = 0;
    let my = 0;

    const paintXY = () => {
      raf = 0;
      if (xRef.current) xRef.current.textContent = pad(Math.round(mx), 4);
      if (yRef.current) yRef.current.textContent = pad(Math.round(my), 4);
    };

    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(paintXY);
    };

    const paintScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      if (sRef.current) sRef.current.textContent = `${pad(pct, 3)}%`;
    };

    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => {
      if (tRef.current) tRef.current.textContent = fmt.format(new Date());
    };

    tick();
    paintScroll();
    const timer = setInterval(tick, 1000);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", paintScroll, { passive: true });

    return () => {
      clearInterval(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", paintScroll);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-2.5 top-1/2 z-40 hidden -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.22em] text-ink/35 tabular-nums [writing-mode:vertical-rl] md:block"
    >
      <span ref={xRef}>0000</span>
      <span className="mx-1.5 text-ink/20">/</span>
      <span ref={yRef}>0000</span>
      <span className="mx-1.5 text-ink/20">/</span>
      <span ref={sRef}>000%</span>
      <span className="mx-1.5 text-ink/20">/</span>
      <span ref={tRef}>--:--:--</span>
      <span className="ml-1.5 text-accent/70">DEL</span>
    </div>
  );
}

export default Telemetry;