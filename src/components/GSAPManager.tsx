"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Map color names to their actual hex values to ensure GSAP can animate them correctly
// (GSAP sometimes struggles animating directly to var(--...) strings depending on setup)
const colorMap: Record<string, string> = {
  ink: "#3D1C24",
  noir: "#1F0F13",
  forest: "#113023",
  paper: "#FFFFFF",
  cream: "#FDF5E6",
  ivory: "#FDF5E1",
  coral: "#DE5336",
  lilac: "#B4D3E6",
  lime: "#B0A5C6",
  "dish-page": "#F8F0E5",
  "dish-postcard": "#ECE0CA",
  "dish-wood": "#2A1D15",
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function GSAPManager() {
  const pathname = usePathname();

  // Smooth scrolling: set up once for the whole app, since this component
  // lives in the root layout and is not remounted between pages.
  useEffect(() => {
    // Disable browser's automatic scroll restoration so page always starts at the top
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    if (!window.location.hash) window.scrollTo(0, 0);

    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  // Page-level animations: rebuilt on every route change so client-side
  // navigation (e.g. the project close button) gets fresh triggers for the
  // new page's sections. revertOnUpdate tears down the previous page's ones.
  useGSAP(
    () => {
      const reduced = prefersReducedMotion();

      // 1. Background color transitions
      const sections = gsap.utils.toArray<HTMLElement>("section[data-bg]");

      sections.forEach((section, i) => {
        const colorName = section.getAttribute("data-bg") || "ivory";
        const targetColor = colorMap[colorName] || colorMap.ivory;
        const toColor = () =>
          gsap.to("body", { backgroundColor: targetColor, duration: reduced ? 0 : 0.8, overwrite: "auto" });

        ScrollTrigger.create({
          trigger: section,
          start: "top 50%",
          end: "bottom 50%",
          onEnter: toColor,
          onEnterBack: toColor,
        });

        // Set initial body color to match first section
        if (i === 0) {
          gsap.set("body", { backgroundColor: targetColor });
        }
      });

      // Sync the body color with wherever the page is currently scrolled to
      // (e.g. arriving at /#work), then recalculate all trigger positions.
      ScrollTrigger.refresh();
      const current = sections.findLast((s) => s.getBoundingClientRect().top <= window.innerHeight / 2);
      if (current) {
        gsap.set("body", { backgroundColor: colorMap[current.getAttribute("data-bg") || "ivory"] || colorMap.ivory });
      }

      if (reduced) return;

      // 2. Text reveals (Headings)
      const headings = gsap.utils.toArray<HTMLElement>("h1, h2, h3");
      headings.forEach((heading) => {
        // Don't animate the interactive hero h1 or elements with no-reveal
        if (heading.closest("#hero") || heading.closest(".no-gsap") || heading.classList.contains("no-reveal")) return;

        gsap.from(heading, {
          scrollTrigger: {
            trigger: heading,
            start: "top 90%",
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });

      // 3. Body text reveals
      const texts = gsap.utils.toArray<HTMLElement>("p, li");
      texts.forEach((text) => {
        // Don't animate hero text
        if (text.closest("#hero") || text.closest(".no-gsap")) return;

        gsap.from(text, {
          scrollTrigger: {
            trigger: text,
            start: "top 95%",
          },
          y: 16,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
        });
      });

      // 4. Image reveals (Clip path mask) + Inner Parallax
      const images = gsap.utils.toArray<HTMLElement>("img");
      images.forEach((img) => {
        const parent = img.parentElement;
        if (!parent || img.closest(".no-reveal") || img.closest("#hero")) return;

        // The reveal animation
        gsap.fromTo(
          parent,
          { clipPath: "inset(20% 0% 20% 0%)", scale: 0.95 },
          {
            scrollTrigger: {
              trigger: parent,
              start: "top 95%",
            },
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.2,
            ease: "power3.inOut",
          }
        );

        // The continuous inner parallax effect on scroll
        // We make the image slightly taller (scale 1.15) and move it up/down as we scroll
        gsap.set(img, { scale: 1.15, transformOrigin: "center center" });
        gsap.fromTo(
          img,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: parent,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}
