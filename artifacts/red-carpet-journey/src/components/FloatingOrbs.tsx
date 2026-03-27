// ── FLOATING 3D CSS ORBS ─────────────────────────────────────
// Decorative ambient 3D spheres with scroll-driven depth movement.
// Pure CSS transforms — no WebGL required.
import { useEffect, useRef } from "react";

interface Orb {
  x: string;
  y: string;
  size: number;
  color: string;
  blur: number;
  speed: number;   // parallax speed relative to scroll
  phase: number;   // floating phase offset
  opacity: number;
}

const ORBS: Orb[] = [
  { x: "8%",  y: "20%", size: 320, color: "rgba(200,16,46,0.13)",  blur: 60, speed: 0.25, phase: 0,    opacity: 1 },
  { x: "78%", y: "15%", size: 240, color: "rgba(184,150,62,0.10)", blur: 50, speed: 0.18, phase: 1.2,  opacity: 1 },
  { x: "60%", y: "55%", size: 180, color: "rgba(200,16,46,0.08)",  blur: 40, speed: 0.32, phase: 2.4,  opacity: 1 },
  { x: "22%", y: "70%", size: 260, color: "rgba(184,150,62,0.07)", blur: 55, speed: 0.14, phase: 0.7,  opacity: 1 },
  { x: "88%", y: "72%", size: 200, color: "rgba(255,255,255,0.04)", blur: 45, speed: 0.22, phase: 3.1, opacity: 1 },
];

interface Props {
  count?: number;
  zIndex?: number;
}

export default function FloatingOrbs({ count = 5, zIndex = 0 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let scrollY = 0;
    let time = 0;
    let rafId = 0;

    function onScroll() {
      scrollY = window.scrollY;
    }

    function animate() {
      rafId = requestAnimationFrame(animate);
      time += 0.008;

      orbRefs.current.forEach((el, i) => {
        if (!el) return;
        const orb = ORBS[i % ORBS.length];

        // Floating sine wave in Y
        const floatY = Math.sin(time * 0.7 + orb.phase) * 18;

        // Parallax depth based on scroll
        const scrollDrift = scrollY * orb.speed;

        // Gentle X drift
        const floatX = Math.cos(time * 0.5 + orb.phase) * 8;

        el.style.transform = `
          translate3d(${floatX}px, ${floatY - scrollDrift * 0.15}px, 0)
          scale(${1 + Math.sin(time * 0.3 + orb.phase) * 0.04})
        `;

        // Pulse opacity slightly
        const pulse = 0.7 + 0.3 * Math.sin(time * 0.6 + orb.phase);
        el.style.opacity = String((orb.opacity * pulse).toFixed(2));
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const visibleOrbs = ORBS.slice(0, count);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex,
      }}
      aria-hidden
    >
      {visibleOrbs.map((orb, i) => (
        <div
          key={i}
          ref={(el) => { orbRefs.current[i] = el; }}
          style={{
            position: "absolute",
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 35%, ${orb.color.replace(/[\d.]+\)$/, "0.9)")}, ${orb.color})`,
            filter: `blur(${orb.blur}px)`,
            willChange: "transform, opacity",
            transform: "translate3d(0,0,0)",
          }}
        />
      ))}
    </div>
  );
}
