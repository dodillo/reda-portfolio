import { expertise, experiences, education, leadership } from "./data.js";
import { initHeroBackground } from "./bg.js";
import { setupContactForm } from "./supabase.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createExpertiseCard(item) {
  const card = document.createElement("article");
  card.className = "expertise-card";

  const title = document.createElement("h3");
  title.className = "expertise-card__title";
  title.textContent = item.title;

  const list = document.createElement("ul");
  list.className = "expertise-card__items";

  item.items.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    list.appendChild(li);
  });

  card.append(title, list);
  return card;
}

function populateExpertise() {
  const container = document.querySelector("#expertise-grid");
  if (!container) return;

  const fragment = document.createDocumentFragment();
  expertise.forEach((item) => fragment.appendChild(createExpertiseCard(item)));
  container.appendChild(fragment);
}

function createTimelineItem(item) {
  const wrapper = document.createElement("div");
  wrapper.className = "timeline-item";

  const card = document.createElement("article");
  card.className = "timeline-card";

  const title = document.createElement("h3");
  title.textContent = item.organization;

  const subtitle = document.createElement("h4");
  subtitle.textContent = `${item.role.toUpperCase()}`;

  const list = document.createElement("ul");
  item.contributions.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    list.appendChild(li);
  });

  card.append(title, subtitle, list);

  const meta = document.createElement("div");
  meta.className = "timeline-meta";

  const periodEl = document.createElement("span");
  periodEl.textContent = item.period;

  const locationEl = document.createElement("p");
  locationEl.textContent = item.location;

  meta.append(periodEl, locationEl);

  const dot = document.createElement("span");
  dot.className = "timeline-dot";

  wrapper.append(card, meta, dot);
  return wrapper;
}

function populateTimeline() {
  const timeline = document.querySelector("#experience-timeline");
  if (!timeline) return;

  const fragment = document.createDocumentFragment();
  experiences.forEach((item) => fragment.appendChild(createTimelineItem(item)));
  timeline.appendChild(fragment);
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  if (item.period) {
    const meta = document.createElement("p");
    meta.className = "card__meta";
    meta.textContent = item.period;
    card.appendChild(meta);
  }

  const title = document.createElement("h3");
  title.className = "card__title";
  title.textContent = item.program || `${item.role} • ${item.organization}`;

  card.appendChild(title);

  if (item.institution || item.organization) {
    const subtitle = document.createElement("p");
    subtitle.className = "card__subtitle";
    subtitle.textContent = item.institution || item.organization;
    card.appendChild(subtitle);
  }

  const list = document.createElement("ul");
  list.className = "card__list";
  const items = item.highlights || item.achievements || [];
  items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });

  card.appendChild(list);
  return card;
}

function populateEducation() {
  const container = document.querySelector("#education-cards");
  if (!container) return;
  const fragment = document.createDocumentFragment();
  education.forEach((item) => fragment.appendChild(createCard(item)));
  container.appendChild(fragment);
}

function populateLeadership() {
  const container = document.querySelector("#leadership-cards");
  if (!container) return;
  const fragment = document.createDocumentFragment();
  leadership.forEach((item) =>
    fragment.appendChild(
      createCard({
        program: `${item.role} • ${item.organization}`,
        highlights: item.achievements,
        period: item.years
      })
    )
  );
  container.appendChild(fragment);
}

function initNavigation() {
  const nav = document.querySelector(".site-nav");
  if (!nav) return;

  const toggle = nav.querySelector(".site-nav__toggle");
  const linksContainer = nav.querySelector(".site-nav__links");
  const headerLinks = nav.querySelectorAll(".site-nav__links a");

  if (linksContainer) {
    linksContainer.setAttribute("aria-expanded", "false");
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      linksContainer?.setAttribute("aria-expanded", String(!expanded));
    });
  }

  headerLinks.forEach((link) => {
    link.addEventListener("click", () => {
      toggle?.setAttribute("aria-expanded", "false");
      linksContainer?.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = nav.querySelector(`a[href="#${entry.target.id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          headerLinks.forEach((lnk) => lnk.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initHeroCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.counter) || 0;
    const suffix = el.textContent.replace(/[0-9]/g, "") || "";
    const duration = 1.6;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function initAnimations() {
  const elements = document.querySelectorAll("[data-animate]");
  if (!elements.length) return;

  const hasGSAP = typeof window !== "undefined" && window.gsap && window.ScrollTrigger;

  if (hasGSAP && !prefersReducedMotion) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray("[data-animate]").forEach((el) => {
      const type = el.dataset.animate;
      if (type === "stagger-up") {
        gsap.from(el.children, {
          opacity: 0,
          y: 26,
          ease: "power3.out",
          duration: 0.9,
          stagger: 0.15,
          scrollTrigger: {
            trigger: el,
            start: "top 85%"
          }
        });
      } else {
        const config = { opacity: 0, ease: "power3.out", duration: 0.9 };
        if (type === "fade-left") config.x = 60;
        else if (type === "fade-right") config.x = -60;
        else if (type === "fade-from-top") config.y = -40;
        else config.y = 40;

        gsap.from(el, {
          ...config,
          scrollTrigger: { trigger: el, start: "top 85%" }
        });
      }
    });
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    elements.forEach((el) => observer.observe(el));
  }
}

function initSmoothScroll() {
  if (prefersReducedMotion || !window.Lenis) {
    return;
  }

  const lenis = new window.Lenis({
    duration: 1.3,
    smooth: true,
    lerp: 0.08,
    wheelMultiplier: 1.1
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  if (window.ScrollTrigger) {
    lenis.on("scroll", window.ScrollTrigger.update);
  }
}

function initHeaderEffects() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    const scrolled = window.scrollY > 32;
    header.classList.toggle("is-condensed", scrolled);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initCurrentYear() {
  const yearEl = document.querySelector("#current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  setupContactForm(form);
}

function initHeroBackgroundCanvas() {
  const canvas = document.querySelector("#hero-canvas");
  initHeroBackground(canvas);
}

function init() {
  populateExpertise();
  populateTimeline();
  populateEducation();
  populateLeadership();
  initHeroBackgroundCanvas();
  initSmoothScroll();
  initAnimations();
  initHeroCounters();
  initNavigation();
  initHeaderEffects();
  initCurrentYear();
  initContactForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
