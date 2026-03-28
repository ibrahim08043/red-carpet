import { type PageId, type ArtistSlug } from "@/App";

interface FooterProps {
  showPage: (id: PageId) => void;
  showArtist: (slug: ArtistSlug) => void;
}

export default function Footer({ showPage, showArtist }: FooterProps) {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-logo">
            <div className="li" />
            <span>
              Red Carpet <em>Journey</em>
            </span>
          </div>
          <p>
            The world's most exclusive celebrity-hosted travel experiences.
            Crafted for those who demand the extraordinary.
          </p>
          <div className="footer-social">
            <a href="#">in</a>
            <a href="#">𝕏</a>
            <a href="#">ig</a>
            <a href="#">f</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Experiences</h4>
          <ul>
            <li>
              <a onClick={() => showPage("tours")}>All Tours</a>
            </li>
            <li>
              <a onClick={() => showPage("tours")}>Music & Arts</a>
            </li>
            <li>
              <a onClick={() => showPage("tours")}>Culinary</a>
            </li>
            <li>
              <a onClick={() => showPage("tours")}>Film & Fashion</a>
            </li>
            <li>
              <a onClick={() => showPage("tours")}>Sport & Adventure</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Partners</h4>
          <ul>
            <li>
              <a onClick={() => showArtist("marco")}>Marco A. Rivera</a>
            </li>
            <li>
              <a onClick={() => showArtist("sofia")}>Sofia Marchetti</a>
            </li>
            <li>
              <a onClick={() => showArtist("amara")}>Amara Diallo</a>
            </li>
            <li>
              <a onClick={() => showArtist("james")}>James O'Brien</a>
            </li>
            <li>
              <a onClick={() => showArtist("carlos")}>Carlos Vega</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <a onClick={() => showPage("about")}>About Us</a>
            </li>
            <li>
              <a onClick={() => showPage("contact")}>Contact</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms of Service</a>
            </li>
            <li>
              <a href="#">Press</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Red Carpet Journey. All rights reserved.</p>
        <p className="tgi">
          A <em>TGI Tours Inc.</em> Brand · IATA Certified · Est. 2005
        </p>
      </div>
    </footer>
  );
}
