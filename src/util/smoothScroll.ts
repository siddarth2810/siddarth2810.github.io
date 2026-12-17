import Lenis from "lenis";

let lenis: Lenis | undefined;

/** The live Lenis instance, or undefined when smooth scrolling is off. */
export const getLenis = () => lenis;

/** Scroll to a position, eased by Lenis when it is running. */
export const scrollToTop = () => {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
};

const start = () => {
  if (lenis) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true, autoRaf: true });
};

const stop = () => {
  lenis?.destroy();
  lenis = undefined;
};

/**
 * Lenis drives wheel scrolling with an eased loop. View transitions swap the
 * <html> attributes Lenis sets, so it is torn down before each swap and
 * started again once the new page is in place.
 */
export const setupSmoothScroll = () => {
  document.addEventListener("astro:page-load", start);
  document.addEventListener("astro:before-swap", stop);
};
