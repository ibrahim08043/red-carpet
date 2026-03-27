// ============================================================
// MASTER SCROLL ANIMATION SYSTEM — GSAP + ScrollTrigger
// ============================================================
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── TEXT REVEAL — split by words, animate staggered
export function revealText(selector: string, container?: HTMLElement) {
  const els = container
    ? container.querySelectorAll<HTMLElement>(selector)
    : document.querySelectorAll<HTMLElement>(selector);

  els.forEach((el) => {
    if (el.dataset.split) return;
    el.dataset.split = "1";

    const words = el.innerHTML.split(" ");
    el.innerHTML = words
      .map(
        (w) =>
          `<span class="word-wrap" style="display:inline-block;overflow:hidden;vertical-align:top;"><span class="word" style="display:inline-block;transform:translateY(110%)">${w}</span></span>`
      )
      .join(" ");

    gsap.to(el.querySelectorAll(".word"), {
      y: 0,
      duration: 1.1,
      stagger: 0.05,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 87%", once: true },
    });
  });
}

// ── HERO PARALLAX — background img + content depth movement
export function initHeroParallax(imgSelector: string, contentSelector: string) {
  const img = document.querySelector<HTMLElement>(imgSelector);
  const content = document.querySelector<HTMLElement>(contentSelector);

  if (img) {
    gsap.to(img, {
      y: "32%",
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      },
    });
  }

  if (content) {
    gsap.to(content, {
      y: "18%",
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "15% top",
        end: "80% top",
        scrub: 1,
      },
    });
  }
}

// ── SECTION REVEAL — fade + translate + scale
export function initSectionReveal(selector: string = ".reveal") {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 60, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
  });
}

// ── STAGGER CHILDREN
export function staggerReveal(parentSelector: string, childSelector: string) {
  document.querySelectorAll<HTMLElement>(parentSelector).forEach((parent) => {
    const children = parent.querySelectorAll<HTMLElement>(childSelector);
    gsap.fromTo(
      children,
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: parent,
          start: "top 84%",
          once: true,
        },
      }
    );
  });
}

// ── TOUR CARDS — dramatic stagger
export function initTourCards() {
  const cards = document.querySelectorAll<HTMLElement>(".tour-card");
  if (!cards.length) return;
  gsap.fromTo(
    cards,
    { opacity: 0, y: 80, scale: 0.95 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.9,
      stagger: 0.16,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".tours-grid",
        start: "top 80%",
        once: true,
      },
    }
  );
}

// ── PARALLAX EFFECT — multi-element
export function initParallax(selector: string, strength: number = 0.25) {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    gsap.to(el, {
      y: () => el.offsetHeight * strength,
      ease: "none",
      scrollTrigger: {
        trigger: el.parentElement || el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });
}

// ── PINNED CINEMATIC SECTION — sticky content reveal during scroll
export function initPinnedSection(
  triggerSelector: string,
  panels: string[],
  scrubDuration: number = 3
) {
  const trigger = document.querySelector<HTMLElement>(triggerSelector);
  if (!trigger) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top top",
      end: `+=${window.innerHeight * scrubDuration}`,
      scrub: 1.5,
      pin: true,
      anticipatePin: 1,
    },
  });

  panels.forEach((panel, i) => {
    if (i === 0) return;
    const el = trigger.querySelector<HTMLElement>(panel);
    if (!el) return;
    tl.fromTo(el, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.5 })
      .to(el, { opacity: 0, y: -60, duration: 0.3 }, "+=0.2");
  });
}

// ── HORIZONTAL SCROLL SECTION
export function initHorizontalScroll(wrapSelector: string, trackSelector: string) {
  const wrap = document.querySelector<HTMLElement>(wrapSelector);
  const track = document.querySelector<HTMLElement>(trackSelector);
  if (!wrap || !track) return;

  const scrollAmount = track.scrollWidth - window.innerWidth;
  if (scrollAmount <= 0) return;

  gsap.to(track, {
    x: -scrollAmount,
    ease: "none",
    scrollTrigger: {
      trigger: wrap,
      start: "top top",
      end: () => `+=${scrollAmount}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
    },
  });
}

// ── COUNTER ANIMATION
export function animateCounter(selector: string, end: number, suffix: string = "") {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  const obj = { val: 0 };
  gsap.fromTo(
    obj,
    { val: 0 },
    {
      val: end,
      duration: 2,
      ease: "power2.out",
      onUpdate() { el.textContent = Math.round(obj.val) + suffix; },
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    }
  );
}

// ── BRAND STATEMENT — text + image parallax depth
export function initBrandStatement() {
  const section = document.querySelector<HTMLElement>(".brand-statement");
  if (!section) return;

  const img = section.querySelector<HTMLElement>(".brand-visual img");
  const badge = section.querySelector<HTMLElement>(".brand-badge");
  const text = section.querySelector<HTMLElement>(".brand-statement-text");

  if (img) {
    gsap.fromTo(
      img,
      { scale: 1.15, filter: "brightness(0.7)" },
      {
        scale: 1,
        filter: "brightness(1)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1.5,
        },
      }
    );
  }

  if (badge) {
    gsap.fromTo(badge, { x: -40, opacity: 0 }, {
      x: 0, opacity: 1, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 75%", once: true },
    });
  }

  if (text) {
    gsap.fromTo(text, { x: -50, opacity: 0 }, {
      x: 0, opacity: 1, duration: 1.1, ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 80%", once: true },
    });
  }
}

// ── NAV HIDE/SHOW ON SCROLL DIRECTION
export function initNavScroll() {
  const nav = document.querySelector<HTMLElement>(".site-nav");
  if (!nav) return;

  let lastY = 0;
  ScrollTrigger.create({
    start: "top -120",
    end: 99999,
    onUpdate: (self) => {
      const dir = self.direction;
      if (dir === 1) {
        gsap.to(nav, { y: -80, duration: 0.4, ease: "power2.in" });
      } else {
        gsap.to(nav, { y: 0, duration: 0.4, ease: "power2.out" });
      }
      lastY = self.scroll();
    },
  });
}

// ── SCROLL VELOCITY TILT — cards tilt based on scroll speed
export function initVelocityTilt(selector: string) {
  const els = document.querySelectorAll<HTMLElement>(selector);
  if (!els.length) return;

  ScrollTrigger.create({
    start: 0,
    end: 99999,
    onUpdate: (self) => {
      const vel = self.getVelocity() / 300;
      const clampedTilt = Math.max(-12, Math.min(12, vel));
      els.forEach((el) => {
        gsap.to(el, {
          rotateX: clampedTilt * 0.4,
          duration: 0.5,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    },
  });
}

// ── 3D PERSPECTIVE SCROLL ENTRIES ─────────────────────────────
// Sections rotate from -15deg to 0 on X axis as they scroll in.
// Gives an Apple-style "rising from depth" feeling.
export function init3DScrollEntries(selector: string = ".section-3d") {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  if (isMobile) {
    initSectionReveal(selector);
    return;
  }

  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    const wrapper = el.parentElement;
    if (wrapper) wrapper.style.perspective = "1200px";
    el.style.transformOrigin = "top center";

    gsap.fromTo(
      el,
      { opacity: 0, rotateX: -18, y: 60, scale: 0.96 },
      {
        opacity: 1,
        rotateX: 0,
        y: 0,
        scale: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 87%",
          once: true,
        },
      }
    );
  });
}

// ── 3D PARALLAX LAYERS — multiple translateZ depths ─────────────
// Assign data-depth="0.1..1.0" on elements for Z-axis parallax
export function init3DParallaxLayers() {
  document.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
    const depth = parseFloat(el.dataset.depth || "0.3");
    const parent = el.closest<HTMLElement>(".parallax-scene");
    if (!parent) return;

    parent.style.perspective = "1000px";

    gsap.to(el, {
      z: depth * 120,
      ease: "none",
      scrollTrigger: {
        trigger: parent,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    });
  });
}

// ── 3D CARD FLIP-IN — cards rotate in from the side ─────────────
export function init3DCardFlipIn(selector: string) {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  if (isMobile) return;

  document.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
    if (el.parentElement) el.parentElement.style.perspective = "1000px";
    gsap.fromTo(
      el,
      { opacity: 0, rotateY: i % 2 === 0 ? -25 : 25, z: -80 },
      {
        opacity: 1,
        rotateY: 0,
        z: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
  });
}

// ── 3D IMAGE PARALLAX — image tilts and scales on scroll ─────────
export function init3DImageScroll(selector: string) {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    gsap.fromTo(
      el,
      { rotateX: 8, scale: 1.06, filter: "brightness(0.75)" },
      {
        rotateX: 0,
        scale: 1,
        filter: "brightness(1)",
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "bottom 20%",
          scrub: 1.8,
        },
      }
    );
  });
}

// ── 3D HERO DEPTH — hero text retreats into Z on scroll ─────────
export function initHero3DDepth() {
  const hero = document.querySelector<HTMLElement>(".hero");
  const h1 = document.querySelector<HTMLElement>(".hero h1");
  const tag = document.querySelector<HTMLElement>(".hero-tag");
  const p = document.querySelector<HTMLElement>(".hero p");
  const btns = document.querySelector<HTMLElement>(".hero-btns");
  if (!hero) return;

  hero.style.perspective = "900px";

  [h1, tag, p, btns].forEach((el, i) => {
    if (!el) return;
    el.style.transformOrigin = "center bottom";
    gsap.to(el, {
      z: -(i + 1) * 28,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "10% top",
        end: "75% top",
        scrub: 1.2,
      },
    });
  });
}

// ── 3D STAT BOXES — float in with perspective ───────────────────
export function init3DStatBoxes(selector: string = ".brand-stat") {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  if (isMobile) return;

  document.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, z: -60, y: 30, rotateX: -12 },
      {
        opacity: 1,
        z: 0,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
    if (el.parentElement) el.parentElement.style.perspective = "800px";
  });
}

// ── REFRESH / KILL
export function refreshScrollTriggers() { ScrollTrigger.refresh(); }
export function killAllScrollTriggers() { ScrollTrigger.getAll().forEach((st) => st.kill()); }

export { gsap, ScrollTrigger };
