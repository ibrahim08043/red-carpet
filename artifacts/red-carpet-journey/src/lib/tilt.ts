// ── 3D MOUSE-TRACKING TILT ──────────────────────────────────
// Applies perspective rotateX/Y based on mouse position within element.
// Works on any HTMLElement — desktop only.

export interface TiltOptions {
  maxTilt?: number;       // degrees, default 12
  perspective?: number;   // px, default 900
  scale?: number;         // scale on hover, default 1.04
  speed?: number;         // lerp speed (0..1), default 0.12
  glare?: boolean;        // add shine overlay, default true
  glareOpacity?: number;  // max glare opacity, default 0.14
}

interface TiltState {
  rafId: number;
  rotX: number;
  rotY: number;
  targetX: number;
  targetY: number;
  mx: number;
  my: number;
  inside: boolean;
  glareEl: HTMLElement | null;
}

export function applyTilt(el: HTMLElement, options: TiltOptions = {}): () => void {
  const {
    maxTilt = 12,
    perspective = 900,
    scale = 1.04,
    speed = 0.1,
    glare = true,
    glareOpacity = 0.14,
  } = options;

  // SKIP on touch/mobile
  if (window.matchMedia("(pointer: coarse)").matches) return () => {};

  const state: TiltState = {
    rafId: 0,
    rotX: 0,
    rotY: 0,
    targetX: 0,
    targetY: 0,
    mx: 0,
    my: 0,
    inside: false,
    glareEl: null,
  };

  el.style.transformStyle = "preserve-3d";
  el.style.transition = "transform 0.1s ease-out";
  el.style.willChange = "transform";

  // GLARE OVERLAY
  if (glare) {
    const shine = document.createElement("div");
    shine.style.cssText = `
      position:absolute;inset:0;pointer-events:none;z-index:99;
      background:radial-gradient(circle at 50% 50%,rgba(255,255,255,${glareOpacity}) 0%,transparent 70%);
      opacity:0;transition:opacity 0.3s;border-radius:inherit;
    `;
    el.style.position = el.style.position || "relative";
    el.style.overflow = "hidden";
    el.appendChild(shine);
    state.glareEl = shine;
  }

  function onMouseEnter() {
    state.inside = true;
    if (state.glareEl) state.glareEl.style.opacity = "1";
  }

  function onMouseMove(e: MouseEvent) {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    state.mx = e.clientX;
    state.my = e.clientY;
    state.targetX = ((e.clientY - cy) / (rect.height / 2)) * -maxTilt;
    state.targetY = ((e.clientX - cx) / (rect.width / 2)) * maxTilt;

    // Update glare position
    if (state.glareEl) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      state.glareEl.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,${glareOpacity}) 0%, transparent 65%)`;
    }
  }

  function onMouseLeave() {
    state.inside = false;
    state.targetX = 0;
    state.targetY = 0;
    if (state.glareEl) state.glareEl.style.opacity = "0";
  }

  function loop() {
    state.rafId = requestAnimationFrame(loop);
    state.rotX += (state.targetX - state.rotX) * speed;
    state.rotY += (state.targetY - state.rotY) * speed;

    const sc = state.inside ? scale : 1 + (scale - 1) * Math.abs(state.rotX / maxTilt);
    el.style.transform = `perspective(${perspective}px) rotateX(${state.rotX.toFixed(3)}deg) rotateY(${state.rotY.toFixed(3)}deg) scale3d(${sc},${sc},${sc})`;
  }

  el.addEventListener("mouseenter", onMouseEnter);
  el.addEventListener("mousemove", onMouseMove);
  el.addEventListener("mouseleave", onMouseLeave);
  state.rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(state.rafId);
    el.removeEventListener("mouseenter", onMouseEnter);
    el.removeEventListener("mousemove", onMouseMove);
    el.removeEventListener("mouseleave", onMouseLeave);
    el.style.transform = "";
    el.style.transformStyle = "";
    el.style.willChange = "";
    if (state.glareEl) state.glareEl.remove();
  };
}

// Apply tilt to ALL matching elements, return cleanup for all
export function applyTiltAll(selector: string, options?: TiltOptions): () => void {
  const els = document.querySelectorAll<HTMLElement>(selector);
  const cleanups: Array<() => void> = [];
  els.forEach((el) => cleanups.push(applyTilt(el, options)));
  return () => cleanups.forEach((fn) => fn());
}
