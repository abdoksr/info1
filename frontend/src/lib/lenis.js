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
  // Reprendre le parcours clavier dans la section choisie.
  const heading = el.querySelector("h1, h2, h3") || el;
  if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  // Une visite dépliée ou un déplacement au clavier peut modifier le défilement natif.
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(top, { duration: 0.65 });
  } else {
    window.scrollTo({ top, behavior: "instant" });
  }
}
