export function scrollToId(id) {
  const el = document.getElementById(id.slice(1));
  if (!el) return;
  const heading = el.querySelector("h1, h2, h3") || el;
  if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
}
