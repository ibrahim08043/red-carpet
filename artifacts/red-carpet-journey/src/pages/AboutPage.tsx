import { useEffect } from "react";
import { type PageId } from "@/App";
import VideoScrollSection from "@/components/VideoScrollSection";
import { init3DScrollEntries, gsap, ScrollTrigger } from "@/lib/gsapAnimations";
import { applyTiltAll } from "@/lib/tilt";

interface Props {
  showPage: (id: PageId) => void;
}

const ABOUT_VIDEO_PANELS = [
  { sub: "Our Foundation", title: "20 Years of|Craft & Excellence|", body: "Built on TGI Tours' global IATA-certified expertise — reimagined for the icons of our time." },
  { sub: "Our Mission", title: "Travel That|Changes You|", body: "We don't just show you the world. We introduce you to the people who live it most fully." },
  { sub: "Our Promise", title: "Nothing Left|to Chance|", body: "From first enquiry to farewell dinner — every detail is handled with absolute precision." },
];

export default function AboutPage({ showPage }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      init3DScrollEntries(".section-3d");
      const cleanupTilt = applyTiltAll(".trust-item", { maxTilt: 10, scale: 1.03, glareOpacity: 0.1 });

      gsap.fromTo(".about-story-text h2",
        { opacity: 0, y: 60, rotateX: -12 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: ".about-story", start: "top 80%", once: true } }
      );

      gsap.fromTo(".about-story-text p",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: ".about-story", start: "top 75%", once: true } }
      );

      gsap.fromTo(".about-visuals img",
        { opacity: 0, scale: 1.05, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.1, stagger: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: ".about-visuals", start: "top 80%", once: true } }
      );

      gsap.fromTo(".trust-item",
        { opacity: 0, y: 40, rotateX: -10 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.12, ease: "back.out(1.4)",
          scrollTrigger: { trigger: ".about-trust", start: "top 80%", once: true } }
      );

      gsap.fromTo(".about-quote blockquote",
        { opacity: 0, y: 50, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: ".about-quote", start: "top 80%", once: true } }
      );

      return () => { cleanupTilt(); };
    }, 200);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <div className="page-hero">
        <img src="https://picsum.photos/seed/rcj-about-hero/1600/400" alt="About" loading="lazy" />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Our <em>Story</em></h1>
          <p>Two decades of excellence, reimagined for the extraordinary traveler</p>
        </div>
      </div>

      <section className="about-story section-3d">
        <div className="about-story-text">
          <h2>Travel Should Feel Like<br /><em>a Red Carpet Moment</em></h2>
          <p>Red Carpet Journey was born from a simple but radical belief: that travel, at its finest, should not just take you to extraordinary places — it should surround you with extraordinary people.</p>
          <p>Built on the foundation of TGI Tours Inc., a globally recognized IATA-certified travel operator with over 20 years of expertise in Mediterranean and international travel, Red Carpet Journey represents our most ambitious vision yet.</p>
          <p>Our Managing Director brings over 25 years of deep industry relationships, IATA certification, and a passion for crafting experiences that transcend the ordinary.</p>
          <button className="btn-primary" onClick={() => showPage("contact")} style={{ marginTop: 10 }}>
            Begin Your Journey
          </button>
        </div>
        <div className="about-visuals">
          <img src="https://picsum.photos/seed/rcj-about1/700/320" alt="Luxury" loading="lazy" />
          <img src="https://picsum.photos/seed/rcj-about2/700/180" alt="Travel" loading="lazy" />
        </div>
      </section>

      {/* ── VIDEO SCROLL ───────────────────────────── */}
      <VideoScrollSection
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
        poster="https://picsum.photos/seed/rcj-about-video/1600/900"
        lines={ABOUT_VIDEO_PANELS}
        scrollHeight="260vh"
        accentColor="var(--gold)"
      />

      <div className="about-quote section-3d">
        <blockquote>
          The world's most extraordinary destinations deserve to be experienced alongside the world's most extraordinary people.
          <cite>— Managing Director · Red Carpet Journey / TGI Tours Inc.</cite>
        </blockquote>
      </div>

      <div className="about-trust">
        <div className="trust-item section-3d">
          <span className="trust-icon">✈️</span>
          <h4>IATA Certified</h4>
          <p>Fully certified international travel operator with 20+ years of trusted global operations.</p>
        </div>
        <div className="trust-item section-3d">
          <span className="trust-icon">🌍</span>
          <h4>Global Network</h4>
          <p>Established partnerships across 60+ destinations in Europe, Asia, Americas, Africa, and the Middle East.</p>
        </div>
        <div className="trust-item section-3d">
          <span className="trust-icon">⭐</span>
          <h4>Celebrity Access</h4>
          <p>Authentic relationships with 40+ global celebrities through our 90EVENTS entertainment division.</p>
        </div>
        <div className="trust-item section-3d">
          <span className="trust-icon">🛡️</span>
          <h4>Concierge Support</h4>
          <p>24/7 dedicated concierge service before, during, and after every Red Carpet Journey experience.</p>
        </div>
      </div>
    </>
  );
}
