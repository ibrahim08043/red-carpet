// ── SCROLL-DRIVEN VIDEO SECTION (NO GSAP PIN) ────────────────
// Pure CSS position:sticky + scroll event = no conflicts with
// other GSAP pins. Progress drives video currentTime, canvas,
// and text panel opacity/transform directly.
import { useEffect, useRef } from "react";

interface Line {
  sub?: string;
  title: string;
  body?: string;
}

interface Props {
  src: string;
  poster?: string;
  lines: Line[];
  scrollHeight?: string;
  accentColor?: string;
}

export default function VideoScrollSection({
  src,
  poster,
  lines,
  scrollHeight = "350vh",
  accentColor = "var(--red)",
}: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelsRef = useRef<Array<HTMLDivElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);

  useEffect(() => {
    const outer = outerRef.current;
    const video = videoRef.current;
    if (!outer) return;

    let videoReady = false;
    let duration = 0;

    function onVideoMeta() {
      videoReady = true;
      duration = video?.duration ?? 0;
    }
    if (video) {
      video.addEventListener("loadedmetadata", onVideoMeta);
      video.load();
    }

    // ── CANVAS SCENE ──────────────────────────────────────────
    function drawCanvas(p: number) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Background sky → warm dusk
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      const h1 = 215 + p * 30;
      const s1 = 50 + p * 20;
      const l1 = 12 + p * 22;
      sky.addColorStop(0, `hsl(${h1},${s1}%,${l1}%)`);
      sky.addColorStop(0.65, `hsl(${25 + p * 15},${40 + p * 20}%,${8 + p * 18}%)`);
      sky.addColorStop(1, `hsl(10,30%,4%)`);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Horizon glow
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.62, 0, W * 0.5, H * 0.62, W * 0.55);
      glow.addColorStop(0, `rgba(200,16,46,${0.14 + p * 0.22})`);
      glow.addColorStop(0.45, `rgba(184,150,62,${0.07 + p * 0.1})`);
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Mountain silhouette
      ctx.beginPath();
      ctx.moveTo(0, H);
      const peaks = 9;
      for (let i = 0; i <= peaks; i++) {
        const px = (i / peaks) * W;
        const py = H * (0.6 - Math.sin((i / peaks) * Math.PI + 0.3) * (0.15 + p * 0.1) - (i % 3 === 0 ? 0.06 : 0));
        i === 0 ? ctx.moveTo(0, H) : ctx.lineTo(px, py);
      }
      ctx.lineTo(W, H);
      ctx.fillStyle = `rgba(8,5,2,${0.72 + p * 0.2})`;
      ctx.fill();

      // Stars
      const starAlpha = Math.max(0, 1 - p * 2.2);
      for (let s = 0; s < 140; s++) {
        const sx = ((s * 127.3) % 1) * W;
        const sy = ((s * 93.7) % 1) * H * 0.55;
        const a = starAlpha * (s % 4 === 0 ? 0.9 : 0.4);
        ctx.beginPath();
        ctx.arc(sx, sy, s % 6 === 0 ? 1.4 : 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fill();
      }

      // Ground reflection strip
      const ground = ctx.createLinearGradient(0, H * 0.78, 0, H);
      ground.addColorStop(0, `rgba(200,16,46,${p * 0.09})`);
      ground.addColorStop(1, `rgba(0,0,0,0.88)`);
      ctx.fillStyle = ground;
      ctx.fillRect(0, H * 0.78, W, H * 0.22);
    }

    // ── RESIZE CANVAS ─────────────────────────────────────────
    function resizeCanvas() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
    }

    // ── RENDER LOOP (lerp progress) ───────────────────────────
    function render() {
      rafRef.current = requestAnimationFrame(render);
      // Smooth interpolation
      progressRef.current += (targetProgressRef.current - progressRef.current) * 0.08;
      const p = progressRef.current;

      // ── Sync video or canvas
      const canvas = canvasRef.current;
      const vid = videoRef.current;
      if (vid && videoReady && duration > 0) {
        const target = p * duration;
        if (Math.abs(vid.currentTime - target) > 0.04) {
          vid.currentTime = target;
        }
        if (parseFloat(vid.style.opacity) < 0.5) {
          vid.style.opacity = "1";
          if (canvas) canvas.style.display = "none";
        }
      } else {
        if (canvas) {
          canvas.style.display = "block";
          drawCanvas(p);
        }
      }

      // ── Progress bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }

      // ── Panels
      panelsRef.current.forEach((panel, i) => {
        if (!panel) return;
        const total = lines.length;
        const start = i / total;
        const end = (i + 1) / total;
        const pp = Math.max(0, Math.min(1, (p - start) / (end - start)));

        const visible = pp > 0.05 && pp < 0.95;
        const enter = pp < 0.35;
        const leave = pp > 0.7;

        const opacity = visible
          ? enter ? pp * 3 : leave ? (1 - pp) * 6 : 1
          : 0;
        const ty = enter
          ? (1 - pp * 3) * 44
          : leave ? -(pp * 3 - 2) * 28 : 0;

        panel.style.opacity = String(Math.max(0, Math.min(1, opacity)).toFixed(3));
        panel.style.transform = `translateY(${ty.toFixed(2)}px)`;
      });
    }

    // ── SCROLL HANDLER ─────────────────────────────────────────
    function onScroll() {
      if (!outer) return;
      const rect = outer.getBoundingClientRect();
      const totalScroll = outer.offsetHeight - window.innerHeight;
      if (totalScroll <= 0) return;
      // How far into the section we've scrolled
      const scrolled = -rect.top;
      targetProgressRef.current = Math.max(0, Math.min(1, scrolled / totalScroll));
    }

    // ── INIT ──────────────────────────────────────────────────
    resizeCanvas();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });
    rafRef.current = requestAnimationFrame(render);
    // Trigger first calculation
    onScroll();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resizeCanvas);
      video?.removeEventListener("loadedmetadata", onVideoMeta);
    };
  }, [src, lines]);

  return (
    <div
      ref={outerRef}
      style={{ height: scrollHeight, position: "relative" }}
    >
      {/* The sticky container — pure CSS, no GSAP pin */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
          background: "#070502",
        }}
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
            display: "block",
          }}
        />

        {/* DARK OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(4,2,1,0.52) 0%, rgba(4,2,1,0.22) 40%, rgba(4,2,1,0.68) 100%)",
            zIndex: 1,
          }}
        />

        {/* TEXT PANELS */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {lines.map((line, i) => (
            <div
              key={i}
              ref={(el) => { panelsRef.current[i] = el; }}
              style={{
                position: "absolute",
                textAlign: "center",
                padding: "0 clamp(28px, 10vw, 140px)",
                opacity: i === 0 ? 1 : 0,
                willChange: "transform, opacity",
              }}
            >
              {line.sub && (
                <p
                  style={{
                    fontFamily: "'Courier New', monospace",
                    fontSize: "clamp(9px,1.1vw,12px)",
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: accentColor,
                    marginBottom: "1rem",
                  }}
                >
                  {line.sub}
                </p>
              )}
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(2rem, 6vw, 5.5rem)",
                  fontWeight: 300,
                  color: "#F8F5F0",
                  lineHeight: 1.08,
                  letterSpacing: "-0.01em",
                  marginBottom: line.body ? "1.4rem" : 0,
                  textShadow: "0 4px 40px rgba(0,0,0,0.45)",
                }}
              >
                {line.title.split("|").map((part, j) =>
                  j % 2 === 1 ? (
                    <em key={j} style={{ color: accentColor, fontStyle: "italic" }}>
                      {part}
                    </em>
                  ) : (
                    <span key={j}>{part}</span>
                  )
                )}
              </h2>
              {line.body && (
                <p
                  style={{
                    color: "rgba(248,245,240,0.72)",
                    fontSize: "clamp(0.9rem, 1.4vw, 1.15rem)",
                    fontWeight: 300,
                    maxWidth: "520px",
                    margin: "0 auto",
                    lineHeight: 1.75,
                  }}
                >
                  {line.body}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* PROGRESS BAR */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: "2px",
            width: "100%",
            background: "rgba(255,255,255,0.08)",
            zIndex: 3,
          }}
        >
          <div
            ref={progressBarRef}
            style={{
              height: "100%",
              width: "100%",
              background: accentColor,
              transformOrigin: "left center",
              transform: "scaleX(0)",
            }}
          />
        </div>

        {/* SCROLL HINT */}
        <div
          style={{
            position: "absolute",
            bottom: "2.2rem",
            right: "2.2rem",
            zIndex: 3,
            display: "flex",
            alignItems: "center",
            gap: "0.55rem",
            color: "rgba(248,245,240,0.4)",
            fontSize: "10px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{ width: "22px", height: "1px", background: "currentColor" }}
          />
          Scroll
        </div>
      </div>
    </div>
  );
}
