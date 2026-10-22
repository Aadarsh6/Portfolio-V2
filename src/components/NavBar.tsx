import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, Sun, Moon, Terminal } from "lucide-react";
import { useTheme } from "../Context/ThemeContext";
import { cn } from "../lib/utils";
import Container from "./Ui/Container";

// Nav mirrors the page's walking order:
// Hero → Work → Stack → About → Contact
const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Stack", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function useClickOutside(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

function NavBar() {
  const { theme, toggleTheme } = useTheme();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  const lastScrollY = useRef(0);
  // Ref sits on the whole header so the fullscreen overlay counts as
  // "inside": clicks on it must not be treated as click-outside.
  const headerRef = useRef<HTMLElement>(null);

  // Reading progress as a motion value: no React re-render per scroll tick.
  const { scrollYProgress } = useScroll();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useClickOutside(headerRef, closeMenu);

  const toggleTerminal = () =>
    window.dispatchEvent(new CustomEvent("portfolio:terminal"));

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 150) setActiveHref(null);
      setScrolled(y > 20);

      const diff = y - lastScrollY.current;
      if (y < 50) {
        setVisible(true);
      } else if (diff > 10) {
        setVisible(false);
        setMenuOpen(false);
      } else if (diff < -10) {
        setVisible(true);
      }
      lastScrollY.current = y;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => !!el,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [menuOpen]);

  // Escape closes the takeover.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <motion.header
      ref={headerRef}
      initial={false}
      animate={{ y: visible ? 0 : "-100%", opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      // A hidden nav must never swallow keyboard focus.
      onFocusCapture={() => setVisible(true)}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Bar background lives on its own layer. backdrop-filter on the header
          itself would turn it into the containing block for the fixed mobile
          overlay and shrink that overlay to the bar's height. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 border-b border-hairline bg-paper/85 backdrop-blur-md transition-opacity duration-500",
          scrolled || menuOpen ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Mobile takeover: curtain drops from the bar, sits beneath it */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            onClick={closeMenu}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 z-0 overflow-y-auto overscroll-contain bg-paper/95 backdrop-blur-xl md:hidden"
            data-lenis-prevent
          >
            <Container className="relative flex h-full flex-col justify-center pb-10 pt-20">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.4, delay: 0.12 + i * 0.06, ease: EASE }}
                    aria-current={activeHref === link.href ? "location" : undefined}
                    className={cn("flex items-baseline gap-4 border-b border-hairline py-5", FOCUS)}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs",
                        activeHref === link.href ? "text-accent" : "text-ink/50",
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="font-display text-4xl font-medium tracking-tight text-ink">
                      {link.label}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="mt-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60"
              >
                <span>Delhi, IN</span>
                <a
                  href="mailto:aadarshakmishra16@gmail.com"
                  className={cn("normal-case tracking-normal transition-colors hover:text-accent", FOCUS)}
                >
                  aadarshakmishra16@gmail.com
                </a>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      <nav aria-label="Primary" className="relative z-10">
        <Container>
          <div className="flex items-center justify-between py-4">
            {/* The AM mark: mono, framed by viewfinder ticks */}
            <a
              href="#hero"
              aria-label="Aadarsh Mishra, back to top"
              className={cn("group flex items-center gap-3", FOCUS)}
            >
              <motion.span
                whileHover={{ scale: 1.05, rotate: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="relative flex h-10 w-10 items-center justify-center"
              >
                <span className="font-mono text-sm font-medium tracking-tight text-ink">AM</span>
                {[
                  "left-0 top-0 border-l border-t",
                  "right-0 top-0 border-r border-t",
                  "bottom-0 left-0 border-b border-l",
                  "bottom-0 right-0 border-b border-r",
                ].map((pos) => (
                  <span
                    key={pos}
                    className={cn(
                      "absolute h-2.5 w-2.5 border-accent/70 transition-colors duration-300 group-hover:border-accent",
                      pos,
                    )}
                  />
                ))}
              </motion.span>
              <span className="hidden text-[15px] font-semibold tracking-tight text-ink sm:inline">
                Aadarsh Mishra
              </span>
            </a>

            {/* Desktop: catalogue numerals + drawn underline */}
            <div className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn("group relative flex items-baseline gap-2 rounded-md px-4 py-2 text-sm font-medium", FOCUS)}
                  >
                    <span
                      className={cn(
                        "font-mono text-[11px] transition-colors duration-300",
                        isActive ? "text-accent" : "text-ink/50 group-hover:text-accent/70",
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={cn(
                        "relative transition-colors duration-300",
                        isActive ? "text-ink" : "text-ink/70 group-hover:text-ink",
                      )}
                    >
                      {link.label}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300",
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              {/* Terminal: visible on purpose, a USP nobody finds is wasted */}
              <button
                onClick={toggleTerminal}
                aria-label="Open terminal (backtick or Control K)"
                title="Terminal: ` or Ctrl+K"
                className={cn(
                  "group flex h-9 items-center gap-2 rounded-full border border-hairline px-3 text-ink/70 transition-colors duration-300 hover:border-accent/50 hover:text-accent active:scale-95",
                  FOCUS,
                )}
              >
                <Terminal size={15} strokeWidth={2.2} aria-hidden="true" />
                {/* Full hint only where there's room; icon-only on md */}
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] lg:inline">
                  Press <span className="text-accent">`</span> or{" "}
                  <span className="text-accent">Ctrl+K</span>
                </span>
              </button>

              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className={cn(
                  "relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-hairline text-accent transition-colors duration-300 hover:border-accent/50 active:scale-95",
                  FOCUS,
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {theme === "dark" ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
                  </motion.span>
                </AnimatePresence>
              </button>

              <button
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setVisible(true);
                }}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink/80 transition-colors duration-300 hover:border-accent/50 hover:text-ink active:scale-95 md:hidden",
                  FOCUS,
                )}
              >
                <motion.div
                  animate={{ rotate: menuOpen ? 90 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {menuOpen ? <X size={16} strokeWidth={2.2} /> : <Menu size={16} strokeWidth={2.2} />}
                </motion.div>
              </button>
            </div>
          </div>
        </Container>

        {/* Reading progress: an accent hairline along the bar's edge */}
        <div className="h-px w-full bg-hairline" aria-hidden="true">
          <motion.div
            className="h-px origin-left bg-accent"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </nav>
    </motion.header>
  );
}

export default NavBar;