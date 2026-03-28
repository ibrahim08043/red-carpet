import { useState, useEffect, useRef, useCallback } from "react";
import HomePage from "@/pages/HomePage";
import ToursPage from "@/pages/ToursPage";
import CelebritiesPage from "@/pages/CelebritiesPage";
import ArtistPage from "@/pages/ArtistPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { initSmoothScroll, destroySmoothScroll } from "@/lib/smoothScroll";
import { initScrollProgress } from "@/lib/scrollProgress";

export type PageId =
  | "home"
  | "tours"
  | "celebrities"
  | "about"
  | "contact"
  | `artist-${"marco" | "sofia" | "leila" | "amara" | "james" | "carlos"}`;

export type ArtistSlug =
  | "marco"
  | "sofia"
  | "leila"
  | "amara"
  | "james"
  | "carlos";

function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageId>("home");
  const [prevPage, setPrevPage] = useState<PageId[]>(["home"]);

  // ── THEME ──────────────────────────────────────────────────────────
  // Default is LIGHT (false). We read localStorage so the user's
  // manual toggle persists across refreshes, but we never fall back
  // to dark — if there's no saved preference, we start light.
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem("rcj-theme") === "dark";
    } catch {
      return false; // always light if localStorage is unavailable
    }
  });
  // ──────────────────────────────────────────────────────────────────

  const pageRef = useRef<HTMLDivElement>(null);

  const showPage = useCallback((id: PageId) => {
    setPrevPage((p) => [...p, id]);
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const showArtist = useCallback(
    (slug: ArtistSlug) => {
      showPage(`artist-${slug}`);
    },
    [showPage],
  );

  const goBack = useCallback(() => {
    const history = [...prevPage];
    history.pop();
    const prev = history[history.length - 1] || "celebrities";
    setPrevPage(history);
    setCurrentPage(prev as PageId);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [prevPage]);

  const toggleTheme = useCallback(() => {
    setIsDark((d) => !d);
  }, []);

  // Apply/remove .dark on <html> and persist the choice
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      try { localStorage.setItem("rcj-theme", "dark"); } catch {}
    } else {
      document.documentElement.classList.remove("dark");
      try { localStorage.setItem("rcj-theme", "light"); } catch {}
    }
  }, [isDark]);

  useEffect(() => {
    initScrollProgress();
    const cleanup = initSmoothScroll();
    return () => {
      cleanup?.();
      destroySmoothScroll();
    };
  }, []);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <Loader onComplete={handleLoaded} />}
      <div className="scroll-progress" id="scroll-progress" />
      <Nav
        currentPage={currentPage}
        showPage={showPage}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />
      <main ref={pageRef}>
        <div
          className={`page ${currentPage === "home" ? "active" : ""}`}
          id="home"
        >
          <HomePage showPage={showPage} showArtist={showArtist} />
        </div>
        <div
          className={`page ${currentPage === "tours" ? "active" : ""}`}
          id="tours"
        >
          <ToursPage showPage={showPage} showArtist={showArtist} />
        </div>
        <div
          className={`page ${currentPage === "celebrities" ? "active" : ""}`}
          id="celebrities"
        >
          <CelebritiesPage showPage={showPage} showArtist={showArtist} />
        </div>
        {(
          [
            "marco",
            "sofia",
            "leila",
            "amara",
            "james",
            "carlos",
          ] as ArtistSlug[]
        ).map((slug) => (
          <div
            key={slug}
            className={`page ${currentPage === `artist-${slug}` ? "active" : ""}`}
            id={`artist-${slug}`}
          >
            <ArtistPage slug={slug} goBack={goBack} showPage={showPage} />
          </div>
        ))}
        <div
          className={`page ${currentPage === "about" ? "active" : ""}`}
          id="about"
        >
          <AboutPage showPage={showPage} />
        </div>
        <div
          className={`page ${currentPage === "contact" ? "active" : ""}`}
          id="contact"
        >
          <ContactPage />
        </div>
      </main>
      <Footer showPage={showPage} showArtist={showArtist} />
    </>
  );
}

export default App;