// SCROLL PROGRESS INDICATOR — thin bar at top synced to scroll
export function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  function update() {
    if (!bar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.setProperty("--scroll-progress", `${pct}%`);
    bar.style.width = `${pct}%`;
  }

  window.addEventListener("scroll", update, { passive: true });
  update();

  return () => window.removeEventListener("scroll", update);
}
