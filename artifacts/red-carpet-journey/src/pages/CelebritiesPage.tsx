import { useState } from "react";
import { type PageId, type ArtistSlug } from "@/App";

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

export default function CelebritiesPage({ showPage, showArtist }: Props) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Musicians", "Actors", "Chefs", "Athletes", "Fashion", "Influencers"];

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

      <div className="celebs-intro">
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

      <div className="celebs-filter-bar">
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
