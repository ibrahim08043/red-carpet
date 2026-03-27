// SMOOTH SCROLL ENGINE — Lenis inertia scrolling + GSAP ScrollTrigger sync
let lenisInstance: any = null;
let rafId: number | null = null;

export function initSmoothScroll(): (() => void) | void {
  if (typeof window === "undefined") return;

  import("lenis").then(({ default: Lenis }) => {
    // DESTROY old instance if exists
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }

    lenisInstance = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.6,
    });

    // SYNC with GSAP ScrollTrigger via native scroll event
    lenisInstance.on("scroll", () => {
      // ScrollTrigger picks up updates via window scroll event automatically
    });

    function raf(time: number) {
      lenisInstance?.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Expose for external use
    (window as any).__lenis = lenisInstance;
  }).catch(() => {
    // Lenis unavailable — fallback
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
