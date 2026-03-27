import { useEffect, useRef } from "react";
import { type PageId, type ArtistSlug } from "@/App";
import ThreeCanvas from "@/components/ThreeCanvas";
import { initHeroParallax, initSectionReveal, staggerReveal, initTourCards } from "@/lib/gsapAnimations";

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
  { slug: "marco" as ArtistSlug, seed: "rcj-c6", name: "Carlos Vega", type: "Film Director" },
  { slug: "sofia" as ArtistSlug, seed: "rcj-c7", name: "Kenji Tanaka", type: "Chef" },
  { slug: "amara" as ArtistSlug, seed: "rcj-c8", name: "Isabella Cruz", type: "Influencer" },
];

export default function HomePage({ showPage, showArtist }: Props) {
  const heroScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      initHeroParallax(".hero-bg-img", ".hero-content");
      initSectionReveal(".reveal");
      staggerReveal(".tours-grid", ".tour-card");
      initTourCards();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero" id="hero-section">
        <img
          className="hero-bg-img"
          src="https://picsum.photos/seed/rcj-hero/1800/1000"
          alt="Luxury travel hero"
          loading="eager"
        />
        <div className="hero-overlay" />
        <ThreeCanvas />
        <div className="hero-content">
          <div className="hero-tag">
            <div className="hero-tag-line" />
            <span>Luxury Celebrity Travel</span>
          </div>
          <h1>
            Travel <em>Beyond</em>
            <br />the Ordinary
          </h1>
          <p>
            Experience the world's most extraordinary destinations alongside acclaimed musicians, celebrated chefs, award-winning actors, and iconic athletes. Every journey, a memory of a lifetime.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => showPage("tours")}>
              Explore Experiences
            </button>
            <button className="btn-outline" onClick={() => showPage("celebrities")}>
              Our Celebrity Partners
            </button>
          </div>
        </div>
        <div className="hero-scroll" ref={heroScrollRef}>
          <div className="hero-scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── BRAND STATEMENT ── */}
      <section className="brand-statement reveal">
        <div className="brand-statement-text">
          <h2>
            Where <em>Celebrity Access</em> Meets World-Class Travel
          </h2>
          <p>
            Red Carpet Journey reimagines luxury travel by placing you alongside the world's most celebrated personalities. Not just tours — shared experiences crafted by icons, for those who seek the truly extraordinary.
          </p>
          <p>
            Born from TGI Tours' 20+ years of Mediterranean and global expertise, we bring you unparalleled access to destinations and personalities that most can only dream of.
          </p>
          <button className="btn-primary" onClick={() => showPage("about")} style={{ marginTop: 14 }}>
            Our Story
          </button>
        </div>
        <div className="brand-visual">
          <img
            src="https://picsum.photos/seed/rcj-brand/800/460"
            alt="Luxury travel experience"
            loading="lazy"
          />
          <div className="brand-badge">
            <span className="n">20+</span>
            <span className="l">Years of Excellence</span>
          </div>
        </div>
      </section>

      {/* ── FEATURED EXPERIENCES ── */}
      <section className="featured-exp">
        <div className="section-header reveal">
          <div className="section-tag"><span>Curated Experiences</span></div>
          <h2 className="section-title">Featured <em>Journeys</em></h2>
          <p className="section-sub">
            Each experience is meticulously crafted with our celebrity partners to offer intimate, unforgettable access to the world's finest destinations.
          </p>
        </div>
        <div className="tours-grid">
          <div className="tour-card" onClick={() => showPage("tours")}>
            <img src="https://picsum.photos/seed/rcj-venice/800/700" alt="Venice" loading="lazy" />
            <div className="tour-card-overlay" />
            <div className="tour-card-content">
              <div className="tour-card-cat">Chef's Edition</div>
              <h3>Venice Through a Culinary Lens</h3>
              <div className="tour-card-dest">📍 Venice, Italy · 8 Days</div>
              <div className="tour-card-footer">
                <div className="tour-card-price"><small>From</small>$12,500</div>
                <button className="tour-card-btn">View Tour</button>
              </div>
            </div>
          </div>
          <div className="tour-card" onClick={() => showPage("tours")}>
            <img src="https://picsum.photos/seed/rcj-greece/800/700" alt="Santorini" loading="lazy" />
            <div className="tour-card-overlay" />
            <div className="tour-card-content">
              <div className="tour-card-cat">Music & Culture</div>
              <h3>Santorini Sunset Sessions</h3>
              <div className="tour-card-dest">📍 Santorini, Greece · 6 Days</div>
              <div className="tour-card-footer">
                <div className="tour-card-price"><small>From</small>$18,900</div>
                <button className="tour-card-btn">View Tour</button>
              </div>
            </div>
          </div>
          <div className="tour-card" onClick={() => showPage("tours")}>
            <img src="https://picsum.photos/seed/rcj-tokyo/800/700" alt="Tokyo" loading="lazy" />
            <div className="tour-card-overlay" />
            <div className="tour-card-content">
              <div className="tour-card-cat">Fashion & Style</div>
              <h3>Tokyo Fashion Week Access</h3>
              <div className="tour-card-dest">📍 Tokyo, Japan · 7 Days</div>
              <div className="tour-card-footer">
                <div className="tour-card-price"><small>From</small>$24,000</div>
                <button className="tour-card-btn">View Tour</button>
              </div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 44 }}>
          <button className="btn-primary" onClick={() => showPage("tours")}>
            View All Experiences
          </button>
        </div>
      </section>

      {/* ── CELEBRITY SCROLL ── */}
      <section className="celebs-scroll-section">
        <div className="section-header reveal">
          <div className="section-tag"><span style={{ color: "var(--gold-light)" }}>Our Partners</span></div>
          <h2 className="section-title">Iconic <em>Hosts</em></h2>
          <p className="section-sub">
            Travel with celebrated personalities from music, film, cuisine, sport, and fashion.
          </p>
        </div>
        <CelebTrack cards={[...CELEB_CARDS, ...CELEB_CARDS]} showArtist={showArtist} />
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-it-works">
        <div className="section-header reveal">
          <div className="section-tag"><span>The Process</span></div>
          <h2 className="section-title">How It <em>Works</em></h2>
          <p className="section-sub">
            From discovery to your first unforgettable day — we handle every detail.
          </p>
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

      {/* ── PRESS ── */}
      <section className="press-section reveal">
        <div className="press-label">As Featured In</div>
        <div className="press-logos">
          {["Condé Nast", "Vogue", "Forbes", "Time", "The Times", "Harper's"].map(p => (
            <div key={p} className="press-logo">{p}</div>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="newsletter reveal">
        <h2>Join the <em>Inner Circle</em></h2>
        <p>Exclusive access to new releases, celebrity announcements, and early booking privileges.</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Your email address" />
          <button>Subscribe</button>
        </div>
      </section>
    </>
  );
}

function CelebTrack({
  cards,
  showArtist,
}: {
  cards: typeof CELEB_CARDS;
  showArtist: (slug: ArtistSlug) => void;
}) {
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
            <img
              src={`https://picsum.photos/seed/${c.seed}/400/350`}
              alt={c.name}
              loading="lazy"
            />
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
