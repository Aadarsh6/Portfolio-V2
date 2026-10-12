import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/* Slow pigment washes — ultramarine with a breath of gilt, drifting
   like ink in water. Cheap by design: radial gradients instead of
   canvas blur, its own clock so pausing never makes pigment jump,
   asleep whenever the hero is off-screen or the tab is hidden, and
   a single still wash when reduced motion is requested. */

type Tint = "lapis" | "gilt";

interface Pigment {
  x: number; y: number;   // anchor, fraction of canvas
  r: number;              // radius, fraction of min(w, h)
  ax: number; ay: number; // drift amplitude
  sx: number; sy: number; // drift speed
  px: number; py: number; // phase
  tint: Tint;
}

const PIGMENTS: Pigment[] = [
  { x: 0.16, y: 0.30, r: 0.58, ax: 0.05, ay: 0.04, sx: 0.10, sy: 0.07, px: 0.0, py: 2.1, tint: "lapis" },
  { x: 0.84, y: 0.20, r: 0.44, ax: 0.04, ay: 0.06, sx: 0.08, sy: 0.11, px: 1.3, py: 0.4, tint: "lapis" },
  { x: 0.62, y: 0.88, r: 0.52, ax: 0.07, ay: 0.04, sx: 0.06, sy: 0.08, px: 3.7, py: 5.2, tint: "lapis" },
  { x: 0.36, y: 0.74, r: 0.30, ax: 0.05, ay: 0.05, sx: 0.12, sy: 0.07, px: 5.1, py: 1.7, tint: "gilt" },
  { x: 0.94, y: 0.66, r: 0.26, ax: 0.05, ay: 0.04, sx: 0.09, sy: 0.10, px: 2.6, py: 3.9, tint: "gilt" },
];

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function PigmentCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let inView = true;
    let w = 0;
    let h = 0;
    let clock = 0;
    let last = 0;

    let colors: Record<Tint, [number, number, number]> = {
      lapis: hexToRgb("#2244A8"),
      gilt: hexToRgb("#A8842C"),
    };
    let strengths: Record<Tint, number> = { lapis: 0.09, gilt: 0.05 };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of PIGMENTS) {
        const x = (p.x + Math.sin(t * p.sx + p.px) * p.ax) * w;
        const y = (p.y + Math.cos(t * p.sy + p.py) * p.ay) * h;
        const r = p.r * Math.min(w, h);
        const [cr, cg, cb] = colors[p.tint];
        const a = strengths[p.tint];
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${a})`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    };

    /* Pigment follows the room — re-read on every theme flip. The
       eclipse covers the screen during the swap, so it's invisible. */
    const readRoom = () => {
      const s = getComputedStyle(document.documentElement);
      colors = {
        lapis: hexToRgb(s.getPropertyValue("--lapis").trim() || "#2244A8"),
        gilt: hexToRgb(s.getPropertyValue("--gilt").trim() || "#A8842C"),
      };
      strengths = document.documentElement.classList.contains("dark")
        ? { lapis: 0.14, gilt: 0.06 }
        : { lapis: 0.09, gilt: 0.05 };
      if (reduced) draw(0);
    };
    readRoom();

    const mo = new MutationObserver(readRoom);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reduced) {
      return () => {
        ro.disconnect();
        mo.disconnect();
      };
    }

    const tick = (now: number) => {
      if (last) clock += (now - last) / 1000;
      last = now;
      draw(clock);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) {
        last = 0; // fresh stamp — no time jump after a pause
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) {
        start();
      } else {
        stop();
      }
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else if (inView) {
        start();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    start();

    return () => {
      stop();
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}

export default PigmentCanvas;