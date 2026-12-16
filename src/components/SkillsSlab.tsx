"use client";

import { useRef, useEffect, type CSSProperties } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { drumFont } from "@/app/skills-font";

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// SKILLS — a row of retro rolling letter drums (like a slot machine / odometer).
// Each drum is a vertical strip of letters; to change word, every drum rolls
// forward to its new letter, staggered left to right, with a motion blur.
// ============================================================================

const skills = [
  "GRAPHIC-DESIGN",
  "MODEL",
  "PHOTOGRAPHER",
  "PROJECT-MANAGER",
  "SOCIAL-MEDIA",
  "BRANDING",
  "MARKETING",
];

const taglines: Record<string, string> = {
  "GRAPHIC-DESIGN": "Turning briefs into visual systems that communicate.",
  "MODEL": "Bringing concepts to life in front of the lens.",
  "PHOTOGRAPHER": "Capturing moments with intention and clarity.",
  "PROJECT-MANAGER": "Coordinating teams, timelines and deliverables.",
  "SOCIAL-MEDIA": "Building presence through content and consistency.",
  "BRANDING": "Shaping identities that feel intentional and memorable.",
  "MARKETING": "Connecting strategy with creative storytelling.",
};

/** Letters printed on each drum, in roll order */
const DRUM = "-ABCDEFGHIJKLMNOPQRSTUVWXYZ&";
const L = DRUM.length;
/** The strip repeats the drum twice so a roll can always move forward */
const STRIP = (DRUM + DRUM).split("");
const MAX_TILES = Math.max(...skills.map((s) => s.length));

/** Pad skill with hyphens, centered */
function padSkill(skill: string): string {
  const padding = MAX_TILES - skill.length;
  const left = Math.floor(padding / 2);
  return "-".repeat(left) + skill + "-".repeat(padding - left);
}
const paddedSkills = skills.map(padSkill);

/** Row height; the window shows the letter plus slivers of its neighbours */
const ROW = "clamp(26px, 5.6vw, 88px)";
const stripY = (row: number) => `translateY(calc(${ROW} * ${0.42 - row}))`;

const ROLL_MS = 1100;
const STAGGER_MS = 45;

export default function SkillsSlab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stripRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const currentIndexRef = useRef(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const cycleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isInViewRef = useRef(false);

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }

  function rollTo(targetIndex: number) {
    clearTimers();
    const target = paddedSkills[targetIndex].split("");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (taglineRef.current) {
      taglineRef.current.style.opacity = "0";
      taglineRef.current.style.transform = "translateY(6px)";
    }

    target.forEach((ch, i) => {
      const el = stripRefs.current[i];
      if (!el) return;
      const idx = Math.max(0, DRUM.indexOf(ch));
      if (reduced) {
        el.style.transition = "none";
        el.style.transform = stripY(idx);
        return;
      }
      // Roll forward into the second copy, then snap back to the first copy
      const delay = i * STAGGER_MS;
      el.style.transition = `transform ${ROLL_MS}ms cubic-bezier(0.2, 0.7, 0.15, 1.04) ${delay}ms, filter 260ms ease ${delay + ROLL_MS * 0.55}ms`;
      el.style.filter = "blur(1.4px)";
      el.style.transform = stripY(L + idx);
      requestAnimationFrame(() => {
        el.style.filter = "blur(0px)";
      });
      timersRef.current.push(
        setTimeout(() => {
          el.style.transition = "none";
          el.style.transform = stripY(idx);
        }, delay + ROLL_MS + 40)
      );
    });

    const settle = reduced ? 0 : (MAX_TILES - 1) * STAGGER_MS + ROLL_MS;
    timersRef.current.push(
      setTimeout(() => {
        currentIndexRef.current = targetIndex;
        if (counterRef.current) {
          counterRef.current.textContent = `No. ${String(targetIndex + 1).padStart(3, "0")} / ${String(skills.length).padStart(3, "0")}`;
        }
        if (taglineRef.current) {
          taglineRef.current.textContent = taglines[skills[targetIndex]];
          taglineRef.current.style.opacity = "1";
          taglineRef.current.style.transform = "translateY(0)";
        }
      }, settle * 0.8)
    );
  }

  function startCycling() {
    if (cycleTimerRef.current) return;
    cycleTimerRef.current = setInterval(() => {
      if (!isInViewRef.current) return;
      rollTo((currentIndexRef.current + 1) % skills.length);
    }, 3600);
  }

  function stopCycling() {
    if (cycleTimerRef.current) {
      clearInterval(cycleTimerRef.current);
      cycleTimerRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      clearTimers();
      stopCycling();
    };
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 85%",
        end: "bottom 15%",
        onEnter: () => {
          isInViewRef.current = true;
          startCycling();
        },
        onLeave: () => {
          isInViewRef.current = false;
          stopCycling();
        },
        onEnterBack: () => {
          isInViewRef.current = true;
          startCycling();
        },
        onLeaveBack: () => {
          isInViewRef.current = false;
          stopCycling();
        },
      });
    },
    { scope: containerRef }
  );

  const initial = paddedSkills[0].split("");

  const drumWindow: CSSProperties = {
    position: "relative",
    width: "clamp(17px, 4.5vw, 70px)",
    height: `calc(${ROW} * 1.84)`,
    overflow: "hidden",
    flexShrink: 0,
    background: "#F2EBDD",
  };

  return (
    <section
      id="skills-counter"
      data-bg="coral"
      ref={containerRef}
      style={{ background: "var(--coral)" }}
      className="relative py-20 md:py-28 overflow-hidden flex flex-col items-center"
    >
      {/* Counter badge */}
      <div
        style={{
          background: "#1A0E12",
          color: "#F5F0E8",
          padding: "6px 14px",
          borderRadius: "3px",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "9px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: "clamp(20px, 3.5vw, 40px)",
          boxShadow: "0 6px 14px -6px rgba(0,0,0,0.5)",
        }}
      >
        <span ref={counterRef}>No. 001 / {String(skills.length).padStart(3, "0")}</span>
      </div>

      {/* Drum housing */}
      <div
        aria-label={skills[0]}
        role="img"
        style={{
          position: "relative",
          padding: "clamp(5px, 0.8vw, 12px)",
          background: "linear-gradient(180deg, #2A1A1E 0%, #120A0C 100%)",
          borderRadius: "clamp(6px, 0.8vw, 12px)",
          boxShadow:
            "0 30px 50px -24px rgba(40,6,0,0.65), 0 2px 0 rgba(255,255,255,0.08) inset, 0 -2px 0 rgba(0,0,0,0.5) inset",
        }}
      >
        <div
          className={drumFont.className}
          style={{
            position: "relative",
            display: "flex",
            gap: "clamp(1px, 0.18vw, 3px)",
            background: "#0D0709",
            borderRadius: "clamp(3px, 0.4vw, 6px)",
            overflow: "hidden",
          }}
        >
          {initial.map((ch, i) => (
            <div key={i} style={drumWindow}>
              <div
                ref={(el) => {
                  stripRefs.current[i] = el;
                }}
                style={{ transform: stripY(Math.max(0, DRUM.indexOf(ch))), willChange: "transform" }}
              >
                {STRIP.map((c, j) => (
                  <div
                    key={j}
                    style={{
                      height: ROW,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: `calc(${ROW} * 0.8)`,
                      lineHeight: 1,
                      color: "#160C0F",
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Cylinder shading: dark at the top and bottom, a highlight across the middle */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(180deg, rgba(10,4,6,0.88) 0%, rgba(10,4,6,0.45) 16%, rgba(10,4,6,0.05) 34%, rgba(255,255,255,0.10) 47%, rgba(255,255,255,0) 56%, rgba(10,4,6,0.06) 68%, rgba(10,4,6,0.5) 86%, rgba(10,4,6,0.9) 100%)",
            }}
          />
          {/* Glass glint */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "8%",
              height: "10%",
              pointerEvents: "none",
              background: "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0))",
            }}
          />
        </div>
      </div>

      {/* Dynamic tagline — changes per skill */}
      <p
        ref={taglineRef}
        style={{
          marginTop: "clamp(20px, 3vw, 40px)",
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "clamp(13px, 1.6vw, 20px)",
          color: "#FDF5E1",
          letterSpacing: "0.01em",
          textAlign: "center",
          maxWidth: "480px",
          lineHeight: 1.5,
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        {taglines[skills[0]]}
      </p>
    </section>
  );
}
