import Lenis from "lenis";

let lenis = null;

export function initLenis() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const instance = new Lenis({ lerp: 0.085, smoothWheel: true, autoRaf: true });
  lenis = instance;
  return () => {
    instance.destroy();
    if (instance === lenis) lenis = null;
  };
}

export function scrollToId(id) {
  const el = document.querySelector(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: -76, duration: 0.85 });
  } else {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "instant" });
  }
}
