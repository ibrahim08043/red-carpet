// SMOOTH SCROLL ENGINE — Lenis-based inertia scrolling
let lenisInstance: any = null;
let rafId: number | null = null;

export function initSmoothScroll(): (() => void) | void {
  if (typeof window === "undefined") return;

  import("lenis").then(({ default: Lenis }) => {
    lenisInstance = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenisInstance?.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Expose for GSAP ScrollTrigger
    (window as any).__lenis = lenisInstance;
  }).catch(() => {
    // Lenis not available, fall back gracefully
  });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    lenisInstance?.destroy();
    lenisInstance = null;
  };
}

export function destroySmoothScroll() {
  if (rafId) cancelAnimationFrame(rafId);
  lenisInstance?.destroy();
  lenisInstance = null;
  delete (window as any).__lenis;
}

export function getLenis() {
  return lenisInstance;
}
