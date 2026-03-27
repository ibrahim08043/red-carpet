// CINEMATIC LOADER
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [pct, setPct] = useState(0);
  const loaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate logo in
    tl.to(logoRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 0.2);

    // Animate progress bar
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 4;
      if (progress >= 100) progress = 100;
      setPct(Math.round(progress));
      if (barRef.current) {
        barRef.current.style.width = `${progress}%`;
      }
      if (progress >= 100) {
        clearInterval(interval);
        // Animate loader out
        setTimeout(() => {
          gsap.to(loaderRef.current, {
            opacity: 0,
            scale: 1.04,
            duration: 0.7,
            ease: "power2.inOut",
            onComplete,
          });
        }, 300);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="loader" ref={loaderRef}>
      <div
        className="loader-logo"
        ref={logoRef}
        style={{ opacity: 0, transform: "translateY(20px)" }}
      >
        <div className="loader-logo-icon" />
        <span className="loader-text">
          Red Carpet <em>Journey</em>
        </span>
      </div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" ref={barRef} />
      </div>
      <div className="loader-pct">{pct}%</div>
    </div>
  );
}
