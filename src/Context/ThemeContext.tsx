/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  /** Pass the click event (or a point) and the change sweeps out from it. */
  toggleTheme: (origin?: { x: number; y: number } | ReactMouseEvent) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/** Keep in sync with --paper in index.css. */
const PAPER: Record<Theme, string> = { light: "#F3F0EA", dark: "#161211" };
const EASE: [number, number, number, number] = [0.83, 0, 0.17, 1];

export function ThemeProvider({ children }: { children: ReactNode }) {
  // <html>'s class is the single source of truth. The script in
  // index.html applies the stored/system preference before first
  // paint (no flash); we only read it back.
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark")
      ? "dark"
      : "light",
  );

  const [eclipse, setEclipse] = useState<{
    x: number;
    y: number;
    next: Theme;
  } | null>(null);
  const [phase, setPhase] = useState<"expand" | "fade">("expand");
  const prefersReducedMotion = useReducedMotion();

  const applyTheme = useCallback((next: Theme) => {
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private browsing — class still applies for this visit */
    }
    setTheme(next);
  }, []);

  /* Tint the mobile browser chrome to match the room. */
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = PAPER[theme];
  }, [theme]);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number } | ReactMouseEvent) => {
      if (eclipse) return; // a sweep is already running

      const next: Theme = theme === "dark" ? "light" : "dark";

      // Keyboard-activated clicks report detail === 0 and land at (0,0);
      // treat them as origin-less and swap instantly.
      let point: { x: number; y: number } | undefined;
      if (origin && "clientX" in origin && origin.clientX > 0) {
        point = { x: origin.clientX, y: origin.clientY };
      } else if (origin && !("clientX" in origin)) {
        point = origin;
      }

      if (!point || prefersReducedMotion) {
        applyTheme(next);
        return;
      }

      setPhase("expand");
      setEclipse({ ...point, next });
    },
    [theme, eclipse, prefersReducedMotion, applyTheme],
  );

  const radius = eclipse
    ? Math.hypot(
        Math.max(eclipse.x, window.innerWidth - eclipse.x),
        Math.max(eclipse.y, window.innerHeight - eclipse.y),
      )
    : 0;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}

      {/* The eclipse: the new room's color sweeps out of the toggle,
          covers the screen, the theme swaps beneath it, then it
          dissolves — gallery lights changing over. */}
      <AnimatePresence>
        {eclipse && (
          <motion.div
            key="theme-eclipse"
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[300]"
            style={{ backgroundColor: PAPER[eclipse.next] }}
            initial={{
              clipPath: `circle(0px at ${eclipse.x}px ${eclipse.y}px)`,
              opacity: 1,
            }}
            animate={
              phase === "expand"
                ? {
                    clipPath: `circle(${radius}px at ${eclipse.x}px ${eclipse.y}px)`,
                    opacity: 1,
                  }
                : { opacity: 0 }
            }
            transition={
              phase === "expand"
                ? { duration: 0.65, ease: EASE }
                : { duration: 0.55, ease: "easeOut" }
            }
            onAnimationComplete={() => {
              if (phase === "expand") {
                applyTheme(eclipse.next); // swap while fully covered
                setPhase("fade");
              } else {
                setEclipse(null);
              }
            }}
          />
        )}
      </AnimatePresence>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}