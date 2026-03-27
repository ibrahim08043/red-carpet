// MASTER SCROLL ANIMATION SYSTEM — GSAP + ScrollTrigger
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// TEXT REVEAL — split by words, animate staggered
export function revealText(selector: string, container?: HTMLElement) {
  const els = container
    ? container.querySelectorAll<HTMLElement>(selector)
    : document.querySelectorAll<HTMLElement>(selector);

  els.forEach(el => {
    if (el.dataset.split) return;
    el.dataset.split = "1";

    const text = el.innerHTML;
    const words = text.split(" ");
    el.innerHTML = words
      .map(w => `<span class="word-wrap" style="display:inline-block;overflow:hidden;vertical-align:top"><span class="word" style="display:inline-block;transform:translateY(110%)">${w}</span></span>`)
      .join(" ");

    gsap.to(el.querySelectorAll(".word"), {
      y: 0,
      duration: 1.0,
      stagger: 0.045,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });
  });
}

// PARALLAX EFFECT — multi-layer depth
export function initParallax(selector: string, strength: number = 0.25) {
  document.querySelectorAll<HTMLElement>(selector).forEach(el => {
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

// SECTION REVEAL — fade + translate + scale
export function initSectionReveal(selector: string = ".reveal") {
  document.querySelectorAll<HTMLElement>(selector).forEach(el => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 48, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
  });
}

// STAGGER CHILDREN — stagger child elements
export function staggerReveal(parentSelector: string, childSelector: string) {
  document.querySelectorAll<HTMLElement>(parentSelector).forEach(parent => {
    const children = parent.querySelectorAll<HTMLElement>(childSelector);
    gsap.fromTo(
      children,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: parent,
          start: "top 85%",
          once: true,
        },
      }
    );
  });
}

// HERO PARALLAX — hero image slow movement
export function initHeroParallax(imgSelector: string, contentSelector: string) {
  const img = document.querySelector<HTMLElement>(imgSelector);
  const content = document.querySelector<HTMLElement>(contentSelector);

  if (img) {
    gsap.to(img, {
      y: "25%",
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  if (content) {
    gsap.to(content, {
      y: "12%",
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "20% top",
        end: "bottom top",
        scrub: true,
      },
    });
  }
}

// TOUR CARDS STAGGER
export function initTourCards() {
  const cards = document.querySelectorAll(".tour-card");
  if (!cards.length) return;

  gsap.fromTo(
    cards,
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".tours-grid",
        start: "top 80%",
        once: true,
      },
    }
  );
}

// REFRESH ALL ScrollTriggers (call after page change)
export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

// KILL ALL ScrollTriggers (cleanup)
export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach(st => st.kill());
}

export { gsap, ScrollTrigger };
