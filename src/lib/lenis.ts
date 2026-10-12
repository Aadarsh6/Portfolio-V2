import Lenis from "lenis";
import { useEffect } from "react";

export default function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: !reduced,
      touchMultiplier: 1.2,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
// …in the cleanup, before lenis.destroy():
delete (window as unknown as { __lenis?: Lenis }).__lenis;

    let raf = 0;
    function loop(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    /* Anchor gliding — every in-page hash link glides instead of
       jumping. Left-click only, no modifier keys held. */
    const NAV_OFFSET = -76;
    const GLIDE_DURATION = reduced ? 0 : 1.15;

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
        ) return;

      const anchor = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || !/^#[a-zA-Z]/.test(hash)) return;

      let target: Element | null = null;
      try {
        target = document.querySelector(hash);
      } catch {
        return;
      }
      if (!target) return;

      e.preventDefault();

      const glide = () =>
        lenis.scrollTo(target as HTMLElement, {
          offset: NAV_OFFSET,
          duration: GLIDE_DURATION,
        });

      /* The mobile menu locks body scroll on this same click and
         restores it after its effect runs — give that a beat. */
      if (document.body.style.overflow === "hidden") {
        setTimeout(glide, 140);
      } else {
        glide();
      }

      history.pushState(null, "", hash);
    };
    document.addEventListener("click", onClick);

    /* Back/forward between sections keeps working. */
    const onPop = () => {
      const hash = window.location.hash;
      if (hash && /^#[a-zA-Z]/.test(hash)) {
        const el = document.querySelector(hash);
        if (el) {
          lenis.scrollTo(el as HTMLElement, { offset: NAV_OFFSET, immediate: true });
          return;
        }
      }
      lenis.scrollTo(0, { immediate: true });
    };
    window.addEventListener("popstate", onPop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      lenis.destroy();
    };
  }, []);
}