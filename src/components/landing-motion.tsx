"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Scroll animation for the landing page, added on top of the server-rendered markup.
 * Readers who ask for reduced motion still get the sticky section, with the screens
 * switching as they scroll but nothing sliding or rising.
 */
export function LandingMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        wide: "(min-width: 720px)", // matches the side-by-side layout in landing.css
      },
      (context) => {
        const { motion, wide } = context.conditions as { motion: boolean; wide: boolean };
        const story = document.getElementById("story");
        if (story) storyMotion(story, motion, wide);
        if (motion) {
          heroMotion();
          reveals();
        }
      },
    );
  });
  return null;
}

/** Strength to Habits: the phone stays put, and each step's screen slides up over the last one. */
function storyMotion(root: HTMLElement, motion: boolean, wide: boolean) {
  const steps = gsap.utils.toArray<HTMLElement>(".lp-story-step", root);
  const screens = gsap.utils.toArray<HTMLElement>(".lp-story-screen", root);
  const shades = gsap.utils.toArray<HTMLElement>(".lp-story-shade", root);
  const glows = gsap.utils.toArray<HTMLElement>(".lp-story-glow", root);
  const dots = gsap.utils.toArray<HTMLElement>(".lp-story-dot", root);

  root.classList.add("is-live");

  const show = (active: number) => {
    steps.forEach((step, index) => step.classList.toggle("is-active", index === active));
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index === active));
    if (!motion) {
      gsap.set(screens, { autoAlpha: (index) => (index === active ? 1 : 0) });
      gsap.set(glows, { autoAlpha: (index) => (index === active ? 1 : 0) });
    }
  };
  show(0);

  // A step is active while it crosses the reading line: mid-screen beside the phone,
  // or lower down on phones, where the text reads below the sticky phone.
  const line = wide ? "center" : "68%";
  steps.forEach((step, index) => {
    ScrollTrigger.create({
      trigger: step,
      start: `top ${line}`,
      end: `bottom ${line}`,
      onToggle: (self) => {
        if (self.isActive) show(index);
      },
    });
  });

  if (!motion) return;

  gsap.set(screens.slice(1), { yPercent: 100, autoAlpha: 1 });
  gsap.set(glows.slice(1), { autoAlpha: 0 });

  steps.slice(1).forEach((step, offset) => {
    const index = offset + 1;
    gsap
      .timeline({
        scrollTrigger: {
          trigger: step,
          start: wide ? "top 88%" : "top bottom",
          end: wide ? "top 45%" : "top 62%",
          scrub: 0.6,
        },
        defaults: { ease: "none" },
      })
      .to(screens[index], { yPercent: 0 }, 0)
      .to(screens[index - 1], { scale: 0.9 }, 0)
      .to(shades[index - 1], { opacity: 0.65 }, 0)
      .to(glows[index], { autoAlpha: 1 }, 0)
      .to(glows[index - 1], { autoAlpha: 0 }, 0);
  });

  // The phone rises into place as the section arrives.
  gsap.from(root.querySelector(".lp-story-phone"), {
    y: 70,
    scale: 0.94,
    ease: "power2.out",
    scrollTrigger: {
      trigger: root,
      start: "top bottom",
      end: wide ? "top 30%" : "top 55%",
      scrub: 0.6,
    },
  });
}

/** The two side phones in the hero fan out as you scroll away. */
function heroMotion() {
  const hero = document.querySelector(".lp-hero");
  if (!hero) return;
  gsap
    .timeline({
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
      defaults: { ease: "none" },
    })
    .to(".lp-hero-left", { xPercent: -12, rotation: -11 }, 0)
    .to(".lp-hero-right", { xPercent: 12, rotation: 11 }, 0)
    .to(".lp-hero-main", { yPercent: -5 }, 0);
}

/** Headings, cards and the closing call to action rise in as they come into view. */
function reveals() {
  const items = gsap.utils.toArray<HTMLElement>(
    [
      ".lp-section-head",
      ".lp-watch .lp-feature-text",
      ".lp-watch-face",
      ".lp-pro-card",
      ".lp-privacy li",
      ".lp-faq-list details",
      ".lp-final > *",
    ].join(","),
  );
  gsap.set(items, { autoAlpha: 0, y: 36 });
  ScrollTrigger.batch(items, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
  });
}
