// ── SCROLL-DRIVEN VIDEO SECTION ───────────────────────────────
// The video's currentTime is 100% tied to scroll position within
// the pinned sticky container — same mechanic as Apple product pages.
// Falls back to canvas if video fails to load or autoplay is blocked.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Line {
  sub?: string;
  title: string;
  body?: string;
}

interface Props {
  src: string;                   // video URL
  poster?: string;               // poster frame
  lines: Line[];                 // text panels tied to scroll
  scrollHeight?: string;         // e.g. "400vh"
  accentColor?: string;
}

export default function VideoScrollSection({
  src,
  poster,
  lines,
  scrollHeight = "350vh",
  accentColor = "var(--red)",
}: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const video = videoRef.current;
    if (!section || !sticky) return;

    // ── CANVAS FALLBACK ANIMATION ─────────────────────────────────
    let canvasFallback = false;
    let rafId = 0;

    function startCanvasFallback(progress: number) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.style.display = "block";
      if (video) video.style.opacity = "0";

      const W = canvas.width = canvas.offsetWidth;
      const H = canvas.height = canvas.offsetHeight;

      // Draw travel-themed abstract canvas scene
      ctx.clearRect(0, 0, W, H);

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
      sky.addColorStop(0, `hsl(${220 + progress * 40},60%,${15 + progress * 25}%)`);
      sky.addColorStop(1, `hsl(${30 + progress * 20},40%,${8 + progress * 20}%)`);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Horizon glow
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.55, 0, W * 0.5, H * 0.55, W * 0.6);
      glow.addColorStop(0, `rgba(200,16,46,${0.15 + progress * 0.2})`);
      glow.addColorStop(0.5, `rgba(184,150,62,${0.08 + progress * 0.12})`);
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Mountains / silhouette
      ctx.beginPath();
      ctx.moveTo(0, H);
      const peaks = 8;
      for (let p = 0; p <= peaks; p++) {
        const px = (p / peaks) * W;
        const py = H * (0.55 - Math.sin((p / peaks) * Math.PI) * (0.18 + progress * 0.12));
        p === 0 ? ctx.moveTo(px, H) : ctx.lineTo(px, py);
      }
      ctx.lineTo(W, H);
      ctx.fillStyle = `rgba(10,8,5,${0.7 + progress * 0.25})`;
      ctx.fill();

      // Particle stars
      for (let s = 0; s < 120; s++) {
        const sx = ((s * 137.508) % 1) * W;
        const sy = ((s * 89.73) % 1) * H * 0.5;
        const alpha = Math.max(0, 1 - progress * 2) * ((s % 3 === 0) ? 0.9 : 0.4);
        ctx.beginPath();
        ctx.arc(sx, sy, s % 5 === 0 ? 1.5 : 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      }

      // Ground reflect
      const ground = ctx.createLinearGradient(0, H * 0.75, 0, H);
      ground.addColorStop(0, `rgba(200,16,46,${progress * 0.12})`);
      ground.addColorStop(1, "rgba(0,0,0,0.9)");
      ctx.fillStyle = ground;
      ctx.fillRect(0, H * 0.75, W, H * 0.25);
    }

    // ── SCROLL TRIGGER ────────────────────────────────────────────
    let duration = 0;
    let videoReady = false;

    function onVideoMeta() {
      videoReady = true;
      duration = video?.duration ?? 0;
    }

    if (video) {
      video.addEventListener("loadedmetadata", onVideoMeta);
      video.load();
    }

    const panels = panelsRef.current;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      pin: sticky,
      pinSpacing: false,
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress;

        // ── Sync video or canvas
        if (video && videoReady && duration > 0) {
          const target = p * duration;
          if (Math.abs(video.currentTime - target) > 0.05) {
            video.currentTime = target;
          }
          video.style.opacity = "1";
          const canvas = canvasRef.current;
          if (canvas) canvas.style.display = "none";
        } else {
          startCanvasFallback(p);
          canvasFallback = true;
        }

        // ── Progress bar
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${p * 100}%`;
        }

        // ── Text panels
        panels.forEach((panel, i) => {
          if (!panel) return;
          const panelStart = i / lines.length;
          const panelEnd = (i + 1) / lines.length;
          const panelP = Math.max(0, Math.min(1, (p - panelStart) / (panelEnd - panelStart)));

          const inView = panelP > 0.05 && panelP < 0.95;
          const entering = panelP < 0.35;
          const leaving = panelP > 0.72;

          panel.style.opacity = inView
            ? entering ? String(panelP * 3) : leaving ? String((1 - panelP) * 6) : "1"
            : "0";
          panel.style.transform = entering
            ? `translateY(${(1 - panelP * 3) * 40}px)`
            : leaving
            ? `translateY(${-(panelP * 3 - 2) * 30}px)`
            : "translateY(0px)";
        });
      },
    });

    return () => {
      trigger.kill();
      cancelAnimationFrame(rafId);
      video?.removeEventListener("loadedmetadata", onVideoMeta);
    };
  }, [src, lines]);

  return (
    <div
      ref={sectionRef}
      className="video-scroll-section"
      style={{ height: scrollHeight, position: "relative" }}
    >
      <div
        ref={stickyRef}
        className="video-scroll-sticky"
      >
        {/* VIDEO */}
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          preload="auto"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0,
            transition: "opacity 0.6s",
          }}
        />

        {/* CANVAS FALLBACK */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "none",
          }}
        />

        {/* OVERLAY GRADIENT */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(5,3,1,0.55) 0%, rgba(5,3,1,0.3) 40%, rgba(5,3,1,0.7) 100%)",
          zIndex: 1,
        }} />

        {/* TEXT PANELS */}
        <div style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          {lines.map((line, i) => (
            <div
              key={i}
              ref={(el) => { if (el) panelsRef.current[i] = el; }}
              style={{
                position: "absolute",
                textAlign: "center",
                padding: "0 clamp(24px,8vw,120px)",
                opacity: i === 0 ? 1 : 0,
                transition: "none",
                willChange: "transform, opacity",
              }}
            >
              {line.sub && (
                <p style={{
                  fontFamily: "var(--font-mono, 'Courier New')",
                  fontSize: "clamp(9px,1.1vw,13px)",
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: accentColor,
                  marginBottom: "1.2rem",
                }}>
                  {line.sub}
                </p>
              )}
              <h2 style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.2rem,6.5vw,6rem)",
                fontWeight: 300,
                color: "#F8F5F0",
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                marginBottom: line.body ? "1.5rem" : 0,
                textShadow: "0 4px 40px rgba(0,0,0,0.4)",
              }}>
                {line.title.split("|").map((part, j) => (
                  j % 2 === 1
                    ? <em key={j} style={{ color: accentColor, fontStyle: "italic" }}>{part}</em>
                    : <span key={j}>{part}</span>
                ))}
              </h2>
              {line.body && (
                <p style={{
                  color: "rgba(248,245,240,0.75)",
                  fontSize: "clamp(0.95rem,1.5vw,1.2rem)",
                  fontWeight: 300,
                  maxWidth: "560px",
                  margin: "0 auto",
                  lineHeight: 1.7,
                }}>
                  {line.body}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* PROGRESS BAR */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "2px",
          width: "0%",
          background: accentColor,
          zIndex: 3,
          transition: "none",
        }} ref={progressBarRef} />

        {/* SCROLL INDICATOR */}
        <div style={{
          position: "absolute",
          bottom: "2rem",
          right: "2rem",
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          color: "rgba(248,245,240,0.5)",
          fontSize: "11px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontFamily: "var(--font-mono, 'Courier New')",
        }}>
          <span style={{ width: "24px", height: "1px", background: "currentColor" }} />
          Scroll
        </div>
      </div>
    </div>
  );
}
