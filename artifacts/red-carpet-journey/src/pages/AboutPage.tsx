import { type PageId } from "@/App";

interface Props {
  showPage: (id: PageId) => void;
}

export default function AboutPage({ showPage }: Props) {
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

      <section className="about-story">
        <div className="about-story-text">
          <h2>
            Travel Should Feel Like
            <br />
            <em>a Red Carpet Moment</em>
          </h2>
          <p>
            Red Carpet Journey was born from a simple but radical belief: that travel, at its finest, should not just take you to extraordinary places — it should surround you with extraordinary people.
          </p>
          <p>
            Built on the foundation of TGI Tours Inc., a globally recognized IATA-certified travel operator with over 20 years of expertise in Mediterranean and international travel, Red Carpet Journey represents our most ambitious vision yet.
          </p>
          <p>
            Our Managing Director brings over 25 years of deep industry relationships, IATA certification, and a passion for crafting experiences that transcend the ordinary. The connections forged through 90EVENTS — our entertainment division — give us unparalleled access to top musicians, artists, and cultural icons worldwide.
          </p>
          <button className="btn-primary" onClick={() => showPage("contact")} style={{ marginTop: 10 }}>
            Begin Your Journey
          </button>
        </div>
        <div className="about-visuals">
          <img src="https://picsum.photos/seed/rcj-about1/700/320" alt="Luxury" loading="lazy" />
          <img src="https://picsum.photos/seed/rcj-about2/700/180" alt="Travel" loading="lazy" />
        </div>
      </section>

      <div className="about-quote">
        <blockquote>
          The world's most extraordinary destinations deserve to be experienced alongside the world's most extraordinary people.
          <cite>— Managing Director · Red Carpet Journey / TGI Tours Inc.</cite>
        </blockquote>
      </div>

      <div className="about-trust">
        <div className="trust-item">
          <span className="trust-icon">✈️</span>
          <h4>IATA Certified</h4>
          <p>Fully certified international travel operator with 20+ years of trusted global operations.</p>
        </div>
        <div className="trust-item">
          <span className="trust-icon">🌍</span>
          <h4>Global Network</h4>
          <p>Established partnerships across 60+ destinations in Europe, Asia, Americas, Africa, and the Middle East.</p>
        </div>
        <div className="trust-item">
          <span className="trust-icon">⭐</span>
          <h4>Celebrity Access</h4>
          <p>Authentic relationships with 40+ global celebrities through our 90EVENTS entertainment division.</p>
        </div>
        <div className="trust-item">
          <span className="trust-icon">🛡️</span>
          <h4>Concierge Support</h4>
          <p>24/7 dedicated concierge service before, during, and after every Red Carpet Journey experience.</p>
        </div>
      </div>
    </>
  );
}
