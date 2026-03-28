import { useState, useEffect } from "react";
import { type PageId, type ArtistSlug } from "@/App";
import VideoScrollSection from "@/components/VideoScrollSection";
import { init3DScrollEntries, init3DCardFlipIn, gsap, ScrollTrigger } from "@/lib/gsapAnimations";
import { applyTiltAll } from "@/lib/tilt";

interface Props {
  showPage: (id: PageId) => void;
  showArtist: (slug: ArtistSlug) => void;
}

const CELEBS = [
  { slug: "marco" as ArtistSlug, seed: "rcj-c1", cat: "Musician", name: "Marco A. Rivera", tours: "3 Active Tours", desc: "Grammy-winning artist takes you through the soul of Santorini, New Orleans & Istanbul through music and culture." },
  { slug: "sofia" as ArtistSlug, seed: "rcj-c2", cat: "Celebrity Chef", name: "Sofia Marchetti", tours: "2 Active Tours", desc: "Michelin-starred chef and author transforms culinary tours of Italy and Spain into profound gastronomic adventures." },
  { slug: "leila" as ArtistSlug, seed: "rcj-c3", cat: "Actress", name: "Leila Navarro", tours: "2 Active Tours", desc: "Award-winning actress brings her love of Latin America and Andalusia to life in stunning, cinematic journeys." },
  { slug: "amara" as ArtistSlug, seed: "rcj-c4", cat: "Fashion Icon", name: "Amara Diallo", tours: "3 Active Tours", desc: "Global style icon hosts immersive fashion journeys through Tokyo, Paris, and Lagos fashion weeks." },
  { slug: "james" as ArtistSlug, seed: "rcj-c5", cat: "Athlete", name: "James O'Brien", tours: "2 Active Tours", desc: "Olympic gold medalist leads adventure and wellness retreats through the Swiss Alps, New Zealand, and Patagonia." },
  { slug: "carlos" as ArtistSlug, seed: "rcj-c6", cat: "Film Director", name: "Carlos Vega", tours: "1 Active Tour", desc: "Cannes-acclaimed director opens up Morocco and Andalusia through cinema, storytelling, and cultural immersion." },
  { slug: "marco" as ArtistSlug, seed: "rcj-c7", cat: "Chef", name: "Kenji Tanaka", tours: "2 Active Tours", desc: "Japan's most celebrated fusion chef guides intimate experiences through Tokyo's hidden culinary underground." },
  { slug: "amara" as ArtistSlug, seed: "rcj-c8", cat: "Influencer", name: "Isabella Cruz", tours: "2 Active Tours", desc: "Renowned wellness influencer leads transformative retreats through Bali, Costa Rica, and Morocco." },
];

const CELEB_VIDEO_PANELS = [
  { sub: "Our Partners", title: "The Icons Who|Guide You|", body: "Not celebrities for appearances — true hosts who share their world with you." },
  { sub: "Authentic Access", title: "Their World.|Your Journey.|", body: "Grammy stages, Michelin kitchens, Olympic trails — all opened for you." },
  { sub: "40+ Partners", title: "Choose Your|Extraordinary|", body: "Musicians, chefs, athletes, directors — six categories of world-class hosts." },
];

export default function CelebritiesPage({ showPage, showArtist }: Props) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Musicians", "Actors", "Chefs", "Athletes", "Fashion", "Influencers"];

  useEffect(() => {
    const timer = setTimeout(() => {
      init3DScrollEntries(".section-3d");
      init3DCardFlipIn(".celeb-profile-card");

      const cleanupTilt = applyTiltAll(".celeb-profile-card", { maxTilt: 12, scale: 1.04, glareOpacity: 0.14 });

      gsap.fromTo(".celebs-intro h2",
        { opacity: 0, y: 50, rotateX: -14 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: "power3.out", delay: 0.15,
          scrollTrigger: { trigger: ".celebs-intro", start: "top 80%", once: true } }
      );

      gsap.fromTo(".celebs-stat",
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12, ease: "back.out(1.5)",
          scrollTrigger: { trigger: ".celebs-stats", start: "top 85%", once: true } }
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
        <img src="https://picsum.photos/seed/rcj-celeb-hero/1600/400" alt="Celebrities" loading="lazy" />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Celebrity <em>Partners</em></h1>
          <p>Icons who shape culture — now shaping your travels</p>
        </div>
      </div>

      <div className="celebs-intro section-3d">
        <div>
          <h2>Travel with the<br /><em>World's Icons</em></h2>
          <p>Our celebrity partners aren't just names on an itinerary. They are the architects of every experience — sharing their personal passions, trusted contacts, and intimate knowledge of each destination.</p>
          <p>From a Grammy-winning musician's favorite late-night jazz bar in New Orleans, to an Olympic athlete's secret training trails in the Swiss Alps — these are moments no travel agent can manufacture.</p>
        </div>
        <div className="celebs-stats">
          <div className="celebs-stat"><div className="n">40+</div><div className="l">Celebrity Partners</div></div>
          <div className="celebs-stat"><div className="n">6</div><div className="l">Categories</div></div>
          <div className="celebs-stat"><div className="n">60+</div><div className="l">Destinations</div></div>
        </div>
      </div>

      {/* ── VIDEO SCROLL ───────────────────────────── */}
      <VideoScrollSection
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
        poster="https://picsum.photos/seed/rcj-celeb-video/1600/900"
        lines={CELEB_VIDEO_PANELS}
        scrollHeight="260vh"
        accentColor="var(--gold)"
      />

      <div className="celebs-filter-bar section-3d">
        <span className="filter-label">Category:</span>
        {filters.map(f => (
          <button
            key={f}
            className={`filter-btn ${activeFilter === f ? "active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="celebs-grid">
        {CELEBS.map((c, i) => (
          <div key={i} className="celeb-profile-card" onClick={() => showArtist(c.slug)}>
            <img src={`https://picsum.photos/seed/${c.seed}/500/600`} alt={c.name} loading="lazy" />
            <div className="celeb-overlay" />
            <div className="celeb-profile-info">
              <div className="celeb-profile-cat">{c.cat}</div>
              <div className="celeb-profile-name">{c.name}</div>
              <div className="celeb-profile-tours">{c.tours}</div>
            </div>
            <div className="celeb-hover">
              <p>{c.desc}</p>
              <button>View Profile</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
