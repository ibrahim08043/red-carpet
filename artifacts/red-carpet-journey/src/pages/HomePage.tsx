// HOME PAGE — cinematic scroll-driven experience
import { useEffect, useRef } from "react";
import { type PageId, type ArtistSlug } from "@/App";
import ThreeCanvas from "@/components/ThreeCanvas";
import ScrollCanvas from "@/components/ScrollCanvas";
import VideoScrollSection from "@/components/VideoScrollSection";
import {
  initHeroParallax,
  initSectionReveal,
  staggerReveal,
  initTourCards,
  initBrandStatement,
  initNavScroll,
  initVelocityTilt,
  init3DScrollEntries,
  init3DCardFlipIn,
  init3DStatBoxes,
  initHero3DDepth,
  gsap,
  ScrollTrigger,
} from "@/lib/gsapAnimations";
import { applyTiltAll } from "@/lib/tilt";

interface Props {
  showPage: (id: PageId) => void;
  showArtist: (slug: ArtistSlug) => void;
}

const CELEB_CARDS = [
  { slug: "marco" as ArtistSlug, seed: "rcj-c1", name: "Marco A. Rivera", type: "Musician" },
  { slug: "sofia" as ArtistSlug, seed: "rcj-c2", name: "Sofia Marchetti", type: "Celebrity Chef" },
  { slug: "leila" as ArtistSlug, seed: "rcj-c3", name: "Leila Navarro", type: "Actress" },
  { slug: "amara" as ArtistSlug, seed: "rcj-c4", name: "Amara Diallo", type: "Fashion Icon" },
  { slug: "james" as ArtistSlug, seed: "rcj-c5", name: "James O'Brien", type: "Athlete" },
  { slug: "carlos" as ArtistSlug, seed: "rcj-c6", name: "Carlos Vega", type: "Film Director" },
  { slug: "marco" as ArtistSlug, seed: "rcj-c7", name: "Kenji Tanaka", type: "Chef" },
  { slug: "amara" as ArtistSlug, seed: "rcj-c8", name: "Isabella Cruz", type: "Influencer" },
];

const TOUR_H_CARDS = [
  { seed: "rcj-venice", title: "Venice Through a Culinary Lens", dest: "Venice, Italy", price: "$12,500", cat: "Culinary" },
  { seed: "rcj-greece", title: "Santorini Sunset Sessions", dest: "Santorini, Greece", price: "$18,900", cat: "Music & Arts" },
  { seed: "rcj-tokyo", title: "Tokyo Fashion Week Access", dest: "Tokyo, Japan", price: "$24,000", cat: "Fashion" },
  { seed: "rcj-morocco", title: "Morocco: A Filmmaker's Eye", dest: "Marrakech, Morocco", price: "$9,800", cat: "Film & Arts" },
  { seed: "rcj-alps", title: "Swiss Alps Retreat", dest: "Swiss Alps, CH", price: "$16,500", cat: "Adventure" },
  { seed: "rcj-nola", title: "New Orleans Soul Immersion", dest: "New Orleans, USA", price: "$8,500", cat: "Music & Arts" },
];

const MANIFESTO_LINES = [
  { num: "01", title: "Access", body: "Front doors that never open for tourists. Private ateliers, clifftop residences, after-hours museums." },
  { num: "02", title: "Presence", body: "Not just near fame — beside it. Your celebrity host is your guide, your dinner companion, your storyteller." },
  { num: "03", title: "Craft", body: "20 years of global operations behind every booking. Nothing is left to chance. Everything is left to wonder." },
];

// Video scroll panels — journey narrative
const HOME_VIDEO_PANELS = [
  { sub: "The Experience", title: "Every Journey Begins with|Wonder|", body: "We place you at the heart of the world's most extraordinary destinations." },
  { sub: "The Access", title: "Doors That Open for|No One Else|", body: "Private ateliers, after-hours museums, clifftop dinners reserved for a chosen few." },
  { sub: "The Icons", title: "Travel Beside the|World's Greatest|", body: "Grammy winners, Michelin chefs, Olympic champions — your personal hosts." },
];

export default function HomePage({ showPage, showArtist }: Props) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      initHeroParallax(".hero-bg-img", ".hero-content");
      initNavScroll();
      initSectionReveal(".reveal");
      staggerReveal(".tours-grid", ".tour-card");
      initTourCards();
      initBrandStatement();
      initVelocityTilt(".tour-card");
      initHero3DDepth();
      init3DScrollEntries(".section-3d");
      init3DCardFlipIn(".step");
      init3DStatBoxes(".brand-stat");

      // 3D tilt on tour and celeb cards
      const cleanupTilt = applyTiltAll(".h-tour-card", { maxTilt: 10, scale: 1.03, glareOpacity: 0.12 });

      // ── MANIFESTO STICKY ──────────────────────────────────────
      const manifesto = document.querySelector<HTMLElement>(".manifesto-section");
      const panels = document.querySelectorAll<HTMLElement>(".manifesto-panel");

      if (manifesto && panels.length > 0) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: manifesto,
            start: "top top",
            end: `+=${window.innerHeight * (panels.length + 1)}`,
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          }
        });

        panels.forEach((panel, i) => {
          if (i !== 0) gsap.set(panel, { opacity: 0, y: 50 });
          tl.to(panel, { opacity: 1, y: 0, duration: 1, ease: "power2.inOut" }, i);
          if (i < panels.length - 1) {
            tl.to(panels[i], { opacity: 0, y: -30, duration: 0.8, ease: "power2.inOut" }, i + 0.6);
          }
        });
      }

      // ── HORIZONTAL SCROLL — tours ─────────────────────────────
      const hWrap = document.querySelector<HTMLElement>(".h-scroll-wrap");
      const hTrack = document.querySelector<HTMLElement>(".h-scroll-track");
      if (hWrap && hTrack) {
        const scrollDist = hTrack.scrollWidth - window.innerWidth + 120;
        if (scrollDist > 0) {
          gsap.to(hTrack, {
            x: -scrollDist,
            ease: "none",
            scrollTrigger: {
              trigger: hWrap,
              start: "top top",
              end: () => `+=${scrollDist}`,
              scrub: 1.2,
              pin: true,
              anticipatePin: 1,
            },
          });
        }
      }

      // ── STATS COUNTER ─────────────────────────────────────────
      document.querySelectorAll<HTMLElement>(".count-up").forEach((el) => {
        const end = parseInt(el.dataset.end || "0", 10);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.fromTo(obj, { val: 0 }, {
          val: end, duration: 2.2, ease: "power2.out",
          onUpdate() { el.textContent = Math.round(obj.val) + suffix; },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // ── CELEB CARDS ───────────────────────────────────────────
      const celebCards = document.querySelectorAll<HTMLElement>(".celeb-card");
      gsap.fromTo(celebCards, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.05, scrollTrigger: { trigger: ".celeb-track-wrap", start: "top 85%", once: true } });

      // ── NEWSLETTER ────────────────────────────────────────────
      gsap.fromTo(".newsletter h2", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".newsletter", start: "top 80%", once: true } });
      gsap.fromTo(".newsletter-form", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out", scrollTrigger: { trigger: ".newsletter", start: "top 80%", once: true } });

      // ── HOW IT WORKS 3D ───────────────────────────────────────
      gsap.fromTo(".steps-grid .step", { opacity: 0, y: 50, rotateX: -12 }, {
        opacity: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".steps-grid", start: "top 80%", once: true },
      });

      return () => { cleanupTilt(); };
    }, 150);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={pageRef}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hero" id="hero-section">
        <img className="hero-bg-img" src="https://picsum.photos/seed/rcj-hero/1800/1000" alt="Luxury travel hero" loading="eager" />
        <div className="hero-overlay" />
        <ScrollCanvas />
        <ThreeCanvas />
        <div className="hero-content">
          <div className="hero-tag">
            <div className="hero-tag-line" />
            <span>Luxury Celebrity Travel</span>
          </div>
          <h1>Travel <em>Beyond</em><br />the Ordinary</h1>
          <p>Experience the world's most extraordinary destinations alongside acclaimed musicians, celebrated chefs, award-winning actors, and iconic athletes.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => showPage("tours")}>Explore Experiences</button>
            <button className="btn-outline" onClick={() => showPage("celebrities")}>Our Celebrity Partners</button>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── BRAND STATEMENT ──────────────────────────────────── */}
      <section className="brand-statement reveal section-3d">
        <div className="brand-statement-text">
          <h2>Where <em>Celebrity Access</em> Meets World-Class Travel</h2>
          <p>Red Carpet Journey reimagines luxury travel by placing you alongside the world's most celebrated personalities. Not just tours — shared experiences crafted by icons, for those who seek the truly extraordinary.</p>
          <p>Born from TGI Tours' 20+ years of Mediterranean and global expertise, we bring you unparalleled access to destinations and personalities that most can only dream of.</p>
          <div className="brand-stats">
            <div className="brand-stat">
              <span className="count-up" data-end="40" data-suffix="+">40+</span>
              <span>Celebrity Partners</span>
            </div>
            <div className="brand-stat">
              <span className="count-up" data-end="60" data-suffix="+">60+</span>
              <span>Destinations</span>
            </div>
            <div className="brand-stat">
              <span className="count-up" data-end="20" data-suffix="+">20+</span>
              <span>Years of Excellence</span>
            </div>
          </div>
          <button className="btn-primary" onClick={() => showPage("about")} style={{ marginTop: 14 }}>Our Story</button>
        </div>
        <div className="brand-visual">
          <img src="https://picsum.photos/seed/rcj-brand/800/460" alt="Luxury travel experience" loading="lazy" />
          <div className="brand-badge"><span className="n">20+</span><span className="l">Years of Excellence</span></div>
        </div>
      </section>

      {/* ── VIDEO SCROLL — CINEMATIC JOURNEY ─────────────────── */}
      <VideoScrollSection
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
        poster="https://picsum.photos/seed/rcj-video1/1600/900"
        lines={HOME_VIDEO_PANELS}
        scrollHeight="320vh"
        accentColor="var(--gold)"
      />

      {/* ── MANIFESTO STICKY SECTION ─────────────────────────── */}
      <section className="manifesto-section">
        <div className="manifesto-bg">
          <img src="https://picsum.photos/seed/rcj-manifesto/1600/900" alt="" aria-hidden />
          <div className="manifesto-bg-overlay" />
        </div>
        {MANIFESTO_LINES.map((item, i) => (
          <div key={i} className="manifesto-panel" style={{ opacity: i === 0 ? 1 : 0 }}>
            <div className="manifesto-num">{item.num}</div>
            <div className="manifesto-content">
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ── HORIZONTAL SCROLL — TOURS ────────────────────────── */}
      <section className="h-scroll-wrap">
        <div className="h-scroll-label">
          <div className="section-tag"><span>Curated Experiences</span></div>
          <h2 className="section-title">Swipe Through <em>Journeys</em></h2>
        </div>
        <div className="h-scroll-track">
          {TOUR_H_CARDS.map((tour, i) => (
            <div key={i} className="h-tour-card" onClick={() => showPage("tours")}>
              <img src={`https://picsum.photos/seed/${tour.seed}/600/700`} alt={tour.title} loading="lazy" />
              <div className="h-tour-overlay" />
              <div className="h-tour-content">
                <div className="h-tour-cat">{tour.cat}</div>
                <h3>{tour.title}</h3>
                <div className="h-tour-dest">📍 {tour.dest}</div>
                <div className="h-tour-price">From {tour.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CELEBRITY SCROLL TRACK ───────────────────────────── */}
      <section className="celebs-scroll-section">
        <div className="section-header reveal">
          <div className="section-tag"><span style={{ color: "var(--gold-light)" }}>Our Partners</span></div>
          <h2 className="section-title">Iconic <em>Hosts</em></h2>
          <p className="section-sub">Travel with celebrated personalities from music, film, cuisine, sport, and fashion.</p>
        </div>
        <CelebTrack cards={[...CELEB_CARDS, ...CELEB_CARDS]} showArtist={showArtist} />
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="how-it-works section-3d">
        <div className="section-header reveal">
          <div className="section-tag"><span>The Process</span></div>
          <h2 className="section-title">How It <em>Works</em></h2>
          <p className="section-sub">From discovery to your first unforgettable day — we handle every detail.</p>
        </div>
        <div className="steps-grid">
          <div className="step reveal">
            <div className="step-num">1</div>
            <h3>Discover & Select</h3>
            <p>Browse our curated collection of celebrity-hosted experiences and find the journey that resonates with your passions.</p>
          </div>
          <div className="step reveal">
            <div className="step-num">2</div>
            <h3>Consult & Personalise</h3>
            <p>Our concierge team crafts your itinerary in close collaboration with you — every detail tailored to your preferences.</p>
          </div>
          <div className="step reveal">
            <div className="step-num">3</div>
            <h3>Experience & Remember</h3>
            <p>Arrive, immerse yourself, and create memories alongside icons. Return home forever changed.</p>
          </div>
        </div>
      </section>

      {/* ── PRESS ────────────────────────────────────────────── */}
      <section className="press-section reveal section-3d">
        <div className="press-label">As Featured In</div>
        <div className="press-logos">
          {["Condé Nast", "Vogue", "Forbes", "Time", "The Times", "Harper's"].map((p) => (
            <div key={p} className="press-logo">{p}</div>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────────── */}
      <section className="newsletter">
        <h2>Join the <em>Inner Circle</em></h2>
        <p>Exclusive access to new releases, celebrity announcements, and early booking privileges.</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Your email address" />
          <button>Subscribe</button>
        </div>
      </section>
    </div>
  );
}

// ── CELEBRITY AUTO-SCROLL TRACK ─────────────────────────────
function CelebTrack({ cards, showArtist }: { cards: typeof CELEB_CARDS; showArtist: (slug: ArtistSlug) => void; }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let paused = false;
    const speed = 0.5;

    function animate() {
      if (!paused && track) {
        x -= speed;
        const half = track.scrollWidth / 2;
        if (Math.abs(x) >= half) x = 0;
        track.style.transform = `translateX(${x}px)`;
      }
      requestAnimationFrame(animate);
    }

    const id = requestAnimationFrame(animate);
    const onEnter = () => { paused = true; };
    const onLeave = () => { paused = false; };
    track.addEventListener("mouseenter", onEnter);
    track.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(id);
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="celeb-track-wrap">
      <div className="celeb-track" ref={trackRef}>
        {cards.map((c, i) => (
          <div key={i} className="celeb-card" onClick={() => showArtist(c.slug)}>
            <img src={`https://picsum.photos/seed/${c.seed}/400/350`} alt={c.name} loading="lazy" />
            <div className="celeb-card-info">
              <div className="celeb-card-name">{c.name}</div>
              <div className="celeb-card-type">{c.type}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
