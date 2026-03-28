import { useEffect } from "react";
import { type PageId, type ArtistSlug } from "@/App";
import VideoScrollSection from "@/components/VideoScrollSection";
import Scene3D from "@/components/Scene3D";
import { init3DScrollEntries, gsap, ScrollTrigger } from "@/lib/gsapAnimations";
import { applyTiltAll } from "@/lib/tilt";

interface Props {
  slug: ArtistSlug;
  goBack: () => void;
  showPage: (id: PageId) => void;
}

const ARTISTS: Record<ArtistSlug, {
  heroSeed: string;
  cat: string;
  name: string;
  tagline: string;
  stats: { n: string; l: string }[];
  bioTitle: string;
  bio: string[];
  highlights: { icon: string; title: string; desc: string }[];
  facts: { k: string; v: string }[];
  destinations: string;
  tours: { seed: string; badges: { cls: string; label: string }[]; title: string; dest: string; duration: string; guests: string; price: string; action: string }[];
  gallerySeed: string;
}> = {
  marco: {
    heroSeed: "rcj-c1-hero",
    cat: "Musician",
    name: "Marco A. Rivera",
    tagline: '"Music is how I see every destination — it reveals what words cannot."',
    stats: [
      { n: "3", l: "Active Tours" },
      { n: "2×", l: "Grammy Winner" },
      { n: "18+", l: "Years Touring" },
    ],
    bioTitle: 'The Artist Who <em>Hears</em> the World',
    bio: [
      "Marco A. Rivera is a two-time Grammy Award-winning musician, composer, and cultural ambassador whose music has defined a generation. Born in Puerto Rico and raised between San Juan and New York City, Marco's sound weaves together jazz, flamenco, and Latin soul into something entirely his own.",
      "Through Red Carpet Journey, Marco invites a select few into the deeply personal world of his travels — the late-night jazz bars of New Orleans that inspired his debut album, the whitewashed clifftops of Santorini where he wrote his most celebrated compositions, and the ancient streets of Istanbul where he discovered the raw beauty of Eastern musical traditions.",
      "Each journey is not a concert tour — it is a deeply intimate cultural immersion. Guests share meals, sunsets, and spontaneous musical moments with Marco, gaining access to the people and places that have shaped one of music's most compelling voices.",
    ],
    highlights: [
      { icon: "🎵", title: "Private Acoustic Performances", desc: "Intimate sets in exclusive locations — clifftops, private estates, and historic venues" },
      { icon: "🍷", title: "Music & Wine Evenings", desc: "Curated wine tastings paired with live musical storytelling from Marco's career" },
      { icon: "🎙️", title: "Songwriting Workshop", desc: "An exclusive session where guests collaborate with Marco to create an original piece" },
      { icon: "🌅", title: "Sunset Yacht Sessions", desc: "Private yacht with live music as the sun dips below the Aegean horizon" },
    ],
    facts: [
      { k: "Category", v: "Musician" },
      { k: "Nationality", v: "Puerto Rican–American" },
      { k: "Genre", v: "Latin Jazz / Flamenco Soul" },
      { k: "Awards", v: "2× Grammy, 3× Latin Grammy" },
      { k: "Active Tours", v: "3 Experiences" },
      { k: "Group Size", v: "Max 8–12 guests" },
    ],
    destinations: "🇬🇷 Santorini, Greece\n🇺🇸 New Orleans, USA\n🇹🇷 Istanbul, Turkey\n🇵🇷 San Juan, Puerto Rico",
    tours: [
      { seed: "rcj-greece2", badges: [{ cls: "badge-gold", label: "Music & Arts" }, { cls: "badge-inquire", label: "Inquire Only" }], title: "Santorini Sunset Sessions", dest: "📍 Santorini, Greece", duration: "6 Days", guests: "Max 8", price: "$18,900", action: "Inquire" },
      { seed: "rcj-nola", badges: [{ cls: "badge-gold", label: "Music & Arts" }, { cls: "badge-book", label: "Book Now" }], title: "New Orleans Soul Immersion", dest: "📍 New Orleans, USA", duration: "5 Days", guests: "Max 12", price: "$8,500", action: "Book Now" },
    ],
    gallerySeed: "rcj-g",
  },
  sofia: {
    heroSeed: "rcj-c2-hero",
    cat: "Celebrity Chef",
    name: "Sofia Marchetti",
    tagline: '"To taste a place is to truly know it — every dish tells a thousand stories."',
    stats: [
      { n: "2", l: "Active Tours" },
      { n: "3×", l: "Michelin Stars" },
      { n: "4", l: "Cookbooks" },
    ],
    bioTitle: 'The Chef Who <em>Tastes</em> the World',
    bio: [
      "Sofia Marchetti holds three Michelin stars across her restaurants in Florence and Milan, but it is her love of travel and discovery that truly defines her. The daughter of a Florentine fishmonger and a Sicilian pastry chef, Sofia learned early that food is geography — that every dish carries the fingerprint of its landscape.",
      "Her Red Carpet Journey experiences are not cooking classes — they are immersive culinary odysseys through the places that have shaped her palate and her philosophy. Guests join her at early-morning fish markets, in the private kitchens of legendary Italian nonnas, and at intimate dinners in centuries-old palazzos.",
      "Sofia's tours sell out within hours of opening — each limited to just 12 guests to preserve the intimacy and personal connection that make these experiences genuinely extraordinary.",
    ],
    highlights: [
      { icon: "🍝", title: "Private Market to Table Dinners", desc: "Shop the morning market with Sofia, then cook and dine together in an exclusive setting" },
      { icon: "🏛️", title: "Palazzo Private Dinners", desc: "Multi-course meals prepared by Sofia in historic Venetian and Florentine private estates" },
      { icon: "🫒", title: "Producers & Artisans Access", desc: "Visits to private olive growers, winemakers, and cheese producers closed to the public" },
      { icon: "📖", title: "Exclusive Recipe Book", desc: "Each guest receives a signed, limited-edition recipe collection from the journey" },
    ],
    facts: [
      { k: "Category", v: "Celebrity Chef" },
      { k: "Nationality", v: "Italian" },
      { k: "Specialty", v: "Modern Italian Cuisine" },
      { k: "Stars", v: "3× Michelin Stars" },
      { k: "Active Tours", v: "2 Experiences" },
      { k: "Group Size", v: "Max 12 guests" },
    ],
    destinations: "🇮🇹 Venice, Italy\n🇪🇸 Seville, Spain\n🇫🇷 Lyon, France",
    tours: [
      { seed: "rcj-venice", badges: [{ cls: "badge-red", label: "Culinary" }, { cls: "badge-book", label: "Book Now" }], title: "Venice Through a Culinary Lens", dest: "📍 Venice, Italy", duration: "8 Days", guests: "Max 12", price: "$12,500", action: "Book Now" },
      { seed: "rcj-seville", badges: [{ cls: "badge-red", label: "Culinary" }, { cls: "badge-inquire", label: "Inquire Only" }], title: "Seville: Flavors of Andalusia", dest: "📍 Seville, Spain", duration: "6 Days", guests: "Max 10", price: "$14,200", action: "Inquire" },
    ],
    gallerySeed: "rcj-sg",
  },
  leila: {
    heroSeed: "rcj-c3-hero",
    cat: "Actress",
    name: "Leila Navarro",
    tagline: '"Travelling is acting — you enter a new character with every border you cross."',
    stats: [
      { n: "2", l: "Active Tours" },
      { n: "BAFTA", l: "Award Winner" },
      { n: "12+", l: "Feature Films" },
    ],
    bioTitle: 'The Actress Who <em>Lives</em> the World',
    bio: [
      "Leila Navarro is one of the most acclaimed actresses of her generation — a BAFTA and Goya Award winner known for her extraordinary range and her fierce commitment to authentic storytelling. Born in Cartagena, Colombia and trained at the Royal Academy of Dramatic Art in London, Leila has spent her career traversing cultures and continents.",
      "Through Red Carpet Journey, Leila opens up the places that have inspired her most transformative roles — the labyrinthine streets of Seville that feature in her Goya-winning performance, the Colombian coast of her childhood, and the ancient olive groves of Alentejo, Portugal, where she wrote her first screenplay.",
      "Every Leila Navarro journey is a masterclass in presence — in learning to observe a place the way an actor observes a character: with patience, curiosity, and total immersion.",
    ],
    highlights: [
      { icon: "🎭", title: "Film Location Visits", desc: "Private tours of the locations that inspired and featured in Leila's most celebrated films" },
      { icon: "✍️", title: "Storytelling Workshops", desc: "An intimate session with Leila on the craft of storytelling — written, spoken, and lived" },
      { icon: "🌊", title: "Colombian Coast Immersion", desc: "Exclusive access to Leila's hometown and the landscapes of her Colombian childhood" },
      { icon: "🎬", title: "Private Screening Evenings", desc: "A curated film evening with Leila discussing the stories behind her most iconic roles" },
    ],
    facts: [
      { k: "Category", v: "Actress" },
      { k: "Nationality", v: "Colombian–British" },
      { k: "Genre", v: "Drama / Arthouse" },
      { k: "Awards", v: "BAFTA, Goya Award" },
      { k: "Active Tours", v: "2 Experiences" },
      { k: "Group Size", v: "Max 10 guests" },
    ],
    destinations: "🇨🇴 Cartagena, Colombia\n🇪🇸 Seville, Spain\n🇵🇹 Alentejo, Portugal",
    tours: [
      { seed: "rcj-cartagena", badges: [{ cls: "badge-gold", label: "Film & Arts" }, { cls: "badge-book", label: "Book Now" }], title: "Cartagena: A Cinematic Journey", dest: "📍 Cartagena, Colombia", duration: "7 Days", guests: "Max 10", price: "$11,500", action: "Book Now" },
      { seed: "rcj-seville2", badges: [{ cls: "badge-gold", label: "Film & Arts" }, { cls: "badge-inquire", label: "Inquire Only" }], title: "Seville: The Story Behind the Story", dest: "📍 Seville, Spain", duration: "5 Days", guests: "Max 8", price: "$13,800", action: "Inquire" },
    ],
    gallerySeed: "rcj-lg",
  },
  amara: {
    heroSeed: "rcj-c4-hero",
    cat: "Fashion Icon & Designer",
    name: "Amara Diallo",
    tagline: '"Style is not what you wear — it is how you inhabit a city."',
    stats: [
      { n: "3", l: "Active Tours" },
      { n: "CFDA", l: "Award Winner" },
      { n: "15+", l: "Years in Fashion" },
    ],
    bioTitle: 'The Icon Who <em>Wears</em> the World',
    bio: [
      "Amara Diallo is one of the most influential voices in global fashion — a Senegalese-French designer and style curator whose work sits at the intersection of heritage and modernity. Her collections have graced the covers of Vogue, Harper's Bazaar, and Elle across 14 countries.",
      "Through Red Carpet Journey, Amara opens the doors to the fashion cities that have defined her career — not the tourist-facing catwalks, but the private ateliers, hidden vintage archives, and intimate designer conversations that shape the future of style.",
      "Guests travel with Amara to Tokyo, Paris, and Lagos during fashion week seasons, experiencing the industry through the eyes of one of its most powerful insiders.",
    ],
    highlights: [
      { icon: "👗", title: "Private Atelier Visits", desc: "Behind-the-scenes access to designers and studios closed to the public" },
      { icon: "🪡", title: "Personal Styling Session", desc: "One-on-one styling consultation with Amara — a wardrobe transformation" },
      { icon: "🎪", title: "Front Row Fashion Week Access", desc: "Seats at exclusive shows and access to after-party industry events" },
    ],
    facts: [
      { k: "Category", v: "Fashion Icon" },
      { k: "Nationality", v: "Senegalese–French" },
      { k: "Active Tours", v: "3 Experiences" },
      { k: "Group Size", v: "Max 10 guests" },
    ],
    destinations: "🇯🇵 Tokyo, Japan\n🇫🇷 Paris, France\n🇳🇬 Lagos, Nigeria",
    tours: [
      { seed: "rcj-tokyo2", badges: [{ cls: "badge-red", label: "Fashion" }, { cls: "badge-inquire", label: "Inquire Only" }], title: "Tokyo Fashion Week Private Access", dest: "📍 Tokyo, Japan", duration: "7 Days", guests: "Max 10", price: "$24,000", action: "Inquire" },
    ],
    gallerySeed: "rcj-ag",
  },
  james: {
    heroSeed: "rcj-c5-hero",
    cat: "Olympic Athlete & Wellness Advocate",
    name: "James O'Brien",
    tagline: '"The body was made to move through the world — I\'ve made it my life\'s work to do so beautifully."',
    stats: [
      { n: "2", l: "Active Tours" },
      { n: "Gold", l: "Olympic Medal" },
      { n: "3×", l: "World Champion" },
    ],
    bioTitle: 'The Champion Who <em>Moves</em> the World',
    bio: [
      "James O'Brien is an Olympic gold medalist and three-time world triathlon champion who has raced on every continent. Renowned as much for his philosophical approach to athletic performance as for his achievements, James has become one of the most sought-after wellness voices in the world.",
      "His Red Carpet Journey experiences are built for those who want to explore the world's most spectacular landscapes on their own terms — through hiking, cycling, swimming, and mindful movement that connects body to place in the most profound way.",
      "Whether trekking through the Swiss Alps, cycling the coastal paths of New Zealand's South Island, or practicing sunrise yoga on a Patagonian glacial moraine, every James O'Brien journey redefines what it means to be truly present in a destination.",
    ],
    highlights: [
      { icon: "🏔️", title: "Alpine Performance Hiking", desc: "Guided high-altitude treks with James through the Swiss Alps' most dramatic terrain" },
      { icon: "🧘", title: "Mindful Movement Sessions", desc: "Daily movement practices — yoga, breathwork, and meditation in extraordinary natural settings" },
      { icon: "🚴", title: "Coastal Cycling Expeditions", desc: "Curated cycling routes through New Zealand's most scenic and secluded coastlines" },
    ],
    facts: [
      { k: "Category", v: "Athlete" },
      { k: "Sport", v: "Triathlon" },
      { k: "Active Tours", v: "2 Experiences" },
      { k: "Group Size", v: "Max 10 guests" },
    ],
    destinations: "🇨🇭 Swiss Alps\n🇳🇿 New Zealand\n🇦🇷 Patagonia",
    tours: [
      { seed: "rcj-alps", badges: [{ cls: "badge-book", label: "Book Now" }], title: "Swiss Alps Performance Retreat", dest: "📍 Swiss Alps, Switzerland", duration: "7 Days", guests: "Max 10", price: "$16,500", action: "Book Now" },
    ],
    gallerySeed: "rcj-jg",
  },
  carlos: {
    heroSeed: "rcj-c6-hero",
    cat: "Film Director & Storyteller",
    name: "Carlos Vega",
    tagline: '"Every landscape is a script waiting to be read — I want to teach you to read them."',
    stats: [
      { n: "1", l: "Active Tour" },
      { n: "Cannes", l: "Jury Prize" },
      { n: "8", l: "Feature Films" },
    ],
    bioTitle: 'The Director Who <em>Frames</em> the World',
    bio: [
      "Carlos Vega is a Cannes Jury Prize-winning director whose films have been celebrated for their extraordinary sense of place — his Morocco trilogy is considered one of the most visually stunning works in contemporary cinema. A Mexico City native who has spent decades traveling the Arab world, Vega possesses a deep, scholar-level knowledge of Moroccan history, architecture, and culture.",
      "His Red Carpet Journey experience is singular — a 9-day odyssey through Morocco that transforms how guests perceive landscape, light, and human life. Carlos teaches the art of seeing: how a filmmaker composes a shot, reads a city's visual language, and finds the story hidden in every corner.",
    ],
    highlights: [
      { icon: "🎬", title: "Film Location Tours", desc: "Private visits to the legendary Moroccan locations featured in Carlos's award-winning trilogy" },
      { icon: "🌙", title: "Sahara Desert Screenings", desc: "Open-air film screenings under the stars in the Sahara, with Carlos's personal commentary" },
      { icon: "📸", title: "Visual Storytelling Masterclass", desc: "A half-day workshop on how to see and capture place through a filmmaker's eye" },
    ],
    facts: [
      { k: "Category", v: "Film Director" },
      { k: "Nationality", v: "Mexican" },
      { k: "Active Tours", v: "1 Experience" },
      { k: "Group Size", v: "Max 14 guests" },
    ],
    destinations: "🇲🇦 Marrakech, Morocco\n🇲🇦 Sahara Desert\n🇲🇦 Atlas Mountains",
    tours: [
      { seed: "rcj-morocco", badges: [{ cls: "badge-gold", label: "Film & Arts" }, { cls: "badge-book", label: "Book Now" }], title: "Morocco: A Filmmaker's Eye", dest: "📍 Marrakech & Atlas, Morocco", duration: "9 Days", guests: "Max 14", price: "$9,800", action: "Book Now" },
    ],
    gallerySeed: "rcj-cg",
  },
};

export default function ArtistPage({ slug, goBack, showPage }: Props) {
  const artist = ARTISTS[slug];

  useEffect(() => {
    if (!artist) return;
    const timer = setTimeout(() => {
      init3DScrollEntries(".section-3d");
      const cleanupTilt = applyTiltAll(".artist-highlight-item", { maxTilt: 8, scale: 1.02, glareOpacity: 0.08 });
      const cleanupTourTilt = applyTiltAll(".artist-tours-grid .tour-list-card-top", { maxTilt: 8, scale: 1.02 });

      gsap.fromTo(".artist-hero-content h1",
        { opacity: 0, y: 60, rotateX: -14 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: "power3.out", delay: 0.1 }
      );
      gsap.fromTo(".artist-hero-stats .artist-hero-stat",
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.8, ease: "back.out(1.4)", delay: 0.3 }
      );
      gsap.fromTo(".artist-bio h2",
        { opacity: 0, y: 40, rotateX: -10 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: ".artist-bio", start: "top 80%", once: true } }
      );
      gsap.fromTo(".artist-highlight-item",
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, stagger: 0.12, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: ".artist-highlights", start: "top 80%", once: true } }
      );
      gsap.fromTo(".gallery-item",
        { opacity: 0, scale: 0.95, rotateX: -8 },
        { opacity: 1, scale: 1, rotateX: 0, stagger: 0.08, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: ".artist-gallery", start: "top 80%", once: true } }
      );

      return () => { cleanupTilt(); cleanupTourTilt(); };
    }, 200);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [artist, slug]);

  if (!artist) return null;

  const artistVideoLines = [
    { sub: artist.cat, title: `The World of|${artist.name.split(" ")[0]}|`, body: "An intimate journey shaped by their passions, their city, their story." },
    { sub: "Private Access", title: `Places that|Inspired a Legend|`, body: "Every location is personal — chosen because it changed everything." },
  ];

  return (
    <>
      <a className="back-btn" onClick={e => { e.preventDefault(); goBack(); }} href="#">
        Back to Celebrity Partners
      </a>

      {/* ── ARTIST HERO with Scene3D ──────────────────────── */}
      <div className="artist-hero" style={{ position: "relative", overflow: "hidden" }}>
        <img src={`https://picsum.photos/seed/${artist.heroSeed}/1600/520`} alt={artist.name} loading="lazy" />
        <div className="artist-hero-overlay" />
        {/* Three.js 3D ambient object in the hero */}
        <div style={{ position: "absolute", right: 0, top: 0, width: "40%", height: "100%", opacity: 0.45, zIndex: 1 }}>
          <Scene3D variant="torus" />
        </div>
        <div className="artist-hero-content" style={{ position: "relative", zIndex: 2 }}>
          <div className="artist-hero-left">
            <div className="artist-cat">{artist.cat}</div>
            <h1>{artist.name}</h1>
            <div className="artist-hero-tagline">{artist.tagline}</div>
          </div>
          <div className="artist-hero-stats">
            {artist.stats.map((s, i) => (
              <div key={i} className="artist-hero-stat">
                <div className="n">{s.n}</div>
                <div className="l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── VIDEO SCROLL ───────────────────────────── */}
      <VideoScrollSection
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
        poster={`https://picsum.photos/seed/${artist.heroSeed}-v/1600/900`}
        lines={artistVideoLines}
        scrollHeight="220vh"
        accentColor="var(--red)"
      />

      <div className="artist-body section-3d">
        <div className="artist-bio">
          <h2 dangerouslySetInnerHTML={{ __html: artist.bioTitle }} />
          {artist.bio.map((p, i) => <p key={i}>{p}</p>)}
          <div className="artist-highlights">
            <h3>Signature Experiences</h3>
            {artist.highlights.map((h, i) => (
              <div key={i} className="artist-highlight-item">
                <div className="artist-highlight-icon">{h.icon}</div>
                <div className="artist-highlight-text">
                  <strong>{h.title}</strong>
                  <span>{h.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="artist-sidebar">
          <div className="artist-sidebar-card">
            <h4>Quick Facts</h4>
            {artist.facts.map((f, i) => (
              <div key={i} className="artist-quick-fact">
                <span className="k">{f.k}</span>
                <span className="v">{f.v}</span>
              </div>
            ))}
          </div>
          <div className="artist-sidebar-card">
            <h4>Destinations</h4>
            <p style={{ whiteSpace: "pre-line" }}>{artist.destinations}</p>
          </div>
          <div style={{ marginTop: 4 }}>
            <button className="btn-primary" style={{ width: "100%", textAlign: "center", display: "block" }} onClick={() => showPage("contact")}>
              Inquire About Tours
            </button>
            <button className="btn-outline-dark" style={{ width: "100%", textAlign: "center", display: "block", marginTop: 10 }} onClick={() => showPage("tours")}>
              Browse All Experiences
            </button>
          </div>
        </div>
      </div>

      {artist.tours.length > 0 && (
        <div className="artist-tours-section section-3d">
          <h2>{artist.name.split(" ")[0]}'s <em>Active Tours</em></h2>
          <div className="artist-tours-grid">
            {artist.tours.map((tour, i) => (
              <div key={i} className="tour-list-card">
                <div className="tour-list-card-top">
                  <img src={`https://picsum.photos/seed/${tour.seed}/800/400`} alt={tour.title} loading="lazy" />
                </div>
                <div className="tour-list-info">
                  <div className="badges">
                    {tour.badges.map(b => <span key={b.label} className={`badge ${b.cls}`}>{b.label}</span>)}
                  </div>
                  <h3>{tour.title}</h3>
                  <div className="dest">{tour.dest}</div>
                  <div className="tour-meta">
                    <div className="tour-meta-item"><strong>{tour.duration}</strong>Duration</div>
                    <div className="tour-meta-item"><strong>{tour.guests}</strong>Guests</div>
                  </div>
                  <div className="tour-list-footer">
                    <div className="tour-price"><small>From</small>{tour.price}</div>
                    <button className="btn-primary" onClick={() => showPage("contact")}>{tour.action}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="artist-gallery section-3d">
        <h2>Journey <em>Gallery</em></h2>
        <div className="gallery-grid">
          <div className="gallery-item tall">
            <img src={`https://picsum.photos/seed/${artist.gallerySeed}1/600/500`} alt="Gallery" loading="lazy" />
          </div>
          {[2, 3, 4, 5].map(n => (
            <div key={n} className="gallery-item">
              <img src={`https://picsum.photos/seed/${artist.gallerySeed}${n}/400/240`} alt="Gallery" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
