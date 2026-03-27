import { useState } from "react";
import { type PageId, type ArtistSlug } from "@/App";

interface Props {
  showPage: (id: PageId) => void;
  showArtist: (slug: ArtistSlug) => void;
}

const TOURS = [
  {
    seed: "rcj-venice2",
    badges: [{ cls: "badge-red", label: "Culinary" }, { cls: "badge-book", label: "Book Now" }],
    title: "Venice Through a Culinary Lens",
    dest: "📍 Venice, Italy",
    artistSlug: "sofia" as ArtistSlug,
    artistName: "Sofia Marchetti",
    desc: "Join award-winning chef Sofia Marchetti on an intimate culinary odyssey through Venice's hidden markets, private palazzos, and Michelin-starred kitchens.",
    duration: "8 Days",
    guests: "Max 12",
    season: "Apr–Oct",
    price: "$12,500",
    action: "Book Now",
  },
  {
    seed: "rcj-greece2",
    badges: [{ cls: "badge-gold", label: "Music & Arts" }, { cls: "badge-inquire", label: "Inquire Only" }],
    title: "Santorini Sunset Sessions",
    dest: "📍 Santorini, Greece",
    artistSlug: "marco" as ArtistSlug,
    artistName: "Marco A. Rivera",
    desc: "Grammy-winning musician Marco A. Rivera hosts an intimate retreat on the clifftops of Oia. Private acoustic performances, yacht cruises, and hidden Aegean gems.",
    duration: "6 Days",
    guests: "Max 8",
    season: "May–Sep",
    price: "$18,900",
    action: "Inquire",
  },
  {
    seed: "rcj-tokyo2",
    badges: [{ cls: "badge-red", label: "Fashion" }, { cls: "badge-inquire", label: "Inquire Only" }],
    title: "Tokyo Fashion Week Private Access",
    dest: "📍 Tokyo, Japan",
    artistSlug: "amara" as ArtistSlug,
    artistName: "Amara Diallo",
    desc: "Fashion icon Amara Diallo curates 7 days of Tokyo's style universe — front-row access, private designer ateliers, Harajuku discoveries, and industry dinners.",
    duration: "7 Days",
    guests: "Max 10",
    season: "Mar & Oct",
    price: "$24,000",
    action: "Inquire",
  },
  {
    seed: "rcj-morocco",
    badges: [{ cls: "badge-gold", label: "Film & Arts" }, { cls: "badge-book", label: "Book Now" }],
    title: "Morocco: A Filmmaker's Eye",
    dest: "📍 Marrakech & Atlas, Morocco",
    artistSlug: "carlos" as ArtistSlug,
    artistName: "Carlos Vega",
    desc: "Acclaimed director Carlos Vega opens up Morocco through cinema — private screenings, medina explorations, Sahara desert camps, and iconic film locations.",
    duration: "9 Days",
    guests: "Max 14",
    season: "Oct–Apr",
    price: "$9,800",
    action: "Book Now",
  },
];

export default function ToursPage({ showPage, showArtist }: Props) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Music & Arts", "Culinary", "Fashion", "Film & Arts", "Adventure"];

  return (
    <>
      <div className="page-hero">
        <img src="https://picsum.photos/seed/rcj-tours-hero/1600/400" alt="Experiences" loading="lazy" />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Curated <em>Experiences</em></h1>
          <p>Where celebrity access meets extraordinary travel</p>
        </div>
      </div>

      <div className="tours-filters">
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

      <div className="tours-list">
        {TOURS.map((tour, i) => (
          <div key={i} className="tour-list-card">
            <div className="tour-list-card-top">
              <img src={`https://picsum.photos/seed/${tour.seed}/800/500`} alt={tour.title} loading="lazy" />
            </div>
            <div className="tour-list-info">
              <div className="badges">
                {tour.badges.map(b => (
                  <span key={b.label} className={`badge ${b.cls}`}>{b.label}</span>
                ))}
              </div>
              <h3>{tour.title}</h3>
              <div className="dest">
                {tour.dest} · with{" "}
                <strong
                  style={{ color: "var(--red)", cursor: "pointer" }}
                  onClick={() => showArtist(tour.artistSlug)}
                >
                  {tour.artistName}
                </strong>
              </div>
              <p className="desc">{tour.desc}</p>
              <div className="tour-meta">
                <div className="tour-meta-item"><strong>{tour.duration}</strong>Duration</div>
                <div className="tour-meta-item"><strong>{tour.guests}</strong>Guests</div>
                <div className="tour-meta-item"><strong>{tour.season}</strong>Season</div>
              </div>
              <div className="tour-list-footer">
                <div className="tour-price"><small>From</small>{tour.price}</div>
                <button className="btn-primary" onClick={() => showPage("contact")}>{tour.action}</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
