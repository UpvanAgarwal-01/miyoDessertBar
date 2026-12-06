/** Smoothly scroll to one of the visit's stops on the homepage */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top, behavior: "smooth" });
}
