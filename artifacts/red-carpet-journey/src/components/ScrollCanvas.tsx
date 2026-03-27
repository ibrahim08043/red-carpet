// SCROLL-CONTROLLED CANVAS — particle field tied to scroll position
// Scrolling forward → animation progresses. Scrolling backward → reverses.
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  ox: number; // origin x
  oy: number; // origin y
  vx: number;
  vy: number;
  size: number;
  color: string;
  speed: number;
  angle: number;
}

const COLORS = [
  "rgba(200,16,46,",
  "rgba(184,150,62,",
  "rgba(255,255,255,",
];

export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let scrollProgress = 0; // 0..1
    let targetProgress = 0;
    let rafId = 0;

    function resize() {
      if (!canvas) return;
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    }

    function initParticles() {
      particles = [];
      const count = Math.min(Math.floor((width * height) / 6000), 200);
      for (let i = 0; i < count; i++) {
        const ox = Math.random() * width;
        const oy = Math.random() * height;
        particles.push({
          x: ox,
          y: oy,
          ox,
          oy,
          vx: 0,
          vy: 0,
          size: Math.random() * 2.5 + 0.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          speed: Math.random() * 0.6 + 0.2,
          angle: Math.random() * Math.PI * 2,
        });
      }
    }

    function onScroll() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = docH > 0 ? Math.min(1, window.scrollY / docH) : 0;
    }

    function draw() {
      rafId = requestAnimationFrame(draw);
      if (!ctx || !canvas) return;

      // Smooth progress
      scrollProgress += (targetProgress - scrollProgress) * 0.04;

      // Clear with trail
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, width, height);

      const phase = scrollProgress * Math.PI * 4; // oscillation phase tied to scroll

      particles.forEach((p) => {
        // Scroll-driven displacement
        const displacement = scrollProgress * 320;
        const targetX = p.ox + Math.cos(p.angle + phase * p.speed) * displacement * 0.5;
        const targetY = p.oy + Math.sin(p.angle * 1.3 + phase * p.speed) * displacement * 0.35
          - scrollProgress * height * 0.4; // drift upward

        p.x += (targetX - p.x) * 0.03;
        p.y += (targetY - p.y) * 0.03;

        // Opacity tied to scroll
        const baseAlpha = 0.15 + scrollProgress * 0.55;
        const pulse = 0.5 + 0.5 * Math.sin(phase * p.speed * 2 + p.angle);
        const alpha = Math.min(1, baseAlpha * pulse);

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 + scrollProgress * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${alpha.toFixed(2)})`;
        ctx.fill();
      });

      // SCAN LINES — cinematic overlaid lines
      if (scrollProgress > 0.05) {
        const lineCount = 3 + Math.floor(scrollProgress * 5);
        for (let i = 0; i < lineCount; i++) {
          const ly = ((scrollProgress * 600 * (i + 1)) % height);
          const grad = ctx.createLinearGradient(0, ly, width, ly);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(0.3, `rgba(200,16,46,${(scrollProgress * 0.08).toFixed(3)})`);
          grad.addColorStop(0.7, `rgba(184,150,62,${(scrollProgress * 0.06).toFixed(3)})`);
          grad.addColorStop(1, "transparent");
          ctx.beginPath();
          ctx.moveTo(0, ly);
          ctx.lineTo(width, ly);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // CENTER GLOW — expands with scroll
      if (scrollProgress > 0.1) {
        const gRadius = 80 + scrollProgress * 300;
        const glow = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, gRadius);
        glow.addColorStop(0, `rgba(200,16,46,${(scrollProgress * 0.12).toFixed(3)})`);
        glow.addColorStop(0.5, `rgba(184,150,62,${(scrollProgress * 0.04).toFixed(3)})`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
        opacity: 0.9,
      }}
    />
  );
}
