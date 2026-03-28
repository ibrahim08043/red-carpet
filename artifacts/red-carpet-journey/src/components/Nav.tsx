import { useEffect, useRef } from "react";
import { type PageId } from "@/App";

interface NavProps {
  currentPage: PageId;
  showPage: (id: PageId) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Nav({ currentPage, showPage, isDark, toggleTheme }: NavProps) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onScroll() {
      if (!navRef.current) return;
      if (window.scrollY > 60) {
        navRef.current.style.padding = "14px 60px";
        navRef.current.style.boxShadow = "0 4px 32px rgba(0,0,0,0.12)";
      } else {
        navRef.current.style.padding = "22px 60px";
        navRef.current.style.boxShadow = "none";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isPage = (id: string) => currentPage === id || currentPage.startsWith(id);

  return (
    <nav id="mainNav" className="site-nav" ref={navRef}>
      <div className="nav-logo" onClick={() => showPage("home")}>
        <div className="nav-logo-icon" />
        <span className="nav-logo-text">
          Red Carpet <em>Journey</em>
        </span>
      </div>
      <ul className="nav-links">
        <li>
          <a onClick={() => showPage("home")} className={isPage("home") && !isPage("tours") && !isPage("celebrities") && !isPage("about") && !isPage("contact") ? "active" : ""}>
            Home
          </a>
        </li>
        <li>
          <a onClick={() => showPage("tours")} className={isPage("tours") ? "active" : ""}>
            Experiences
          </a>
        </li>
        <li>
          <a onClick={() => showPage("celebrities")} className={isPage("celebrities") || currentPage.startsWith("artist") ? "active" : ""}>
            Celebrity Partners
          </a>
        </li>
        <li>
          <a onClick={() => showPage("about")} className={isPage("about") ? "active" : ""}>
            About Us
          </a>
        </li>
        <li>
          <a onClick={() => showPage("contact")} className={isPage("contact") ? "active" : ""}>
            Contact
          </a>
        </li>
      </ul>
      <div className="nav-right">
        {/* <button className="nav-theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {isDark ? "☀" : "◐"}
        </button> */}
        <button className="nav-cta" onClick={() => showPage("contact")}>
          Inquire Now
        </button>
      </div>
    </nav>
  );
}
