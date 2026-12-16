"use client";

import { useCallback, useState, type CSSProperties } from "react";
import Link from "next/link";
import Lightbox, { type LightboxItem, type LightboxState } from "@/components/Lightbox";
import { stylingLooks, type StylingLook } from "@/content/styling";

// ============================================================================
// STYLING — each look in src/content/styling.ts is two full-width pages:
//   1. concept page: moodboard collage with keyword notes, script title,
//      concept and how I worked
//   2. photo page: the final frames
// joined by a torn-paper edge. Every other look mirrors left/right.
// ============================================================================

function Photo({ src, alt, onOpen, className = "", imgClass = "" }: { src: string; alt: string; onOpen: () => void; className?: string; imgClass?: string }) {
  return (
    <button onClick={onOpen} className={`no-reveal group block overflow-hidden ${className}`} aria-label={`Enlarge: ${alt}`}>
      <img src={src} alt={alt} className={`block w-full h-auto transition-transform duration-700 group-hover:scale-[1.02] ${imgClass}`} />
    </button>
  );
}

const paperTexture: CSSProperties = {
  backgroundImage:
    "radial-gradient(ellipse at 15% 10%, rgba(255,255,255,0.07), transparent 45%), radial-gradient(ellipse at 85% 90%, rgba(0,0,0,0.25), transparent 50%)",
};

/** Grid placement of the four smaller finals around the hero (desktop) */
const sideSlots = ["md:col-start-1 md:row-start-1", "md:col-start-1 md:row-start-2", "md:col-start-3 md:row-start-1", "md:col-start-3 md:row-start-2"];

// ---------------------------------------------------------------------------
// One look
// ---------------------------------------------------------------------------

function LookSpread({ look, index, openImages }: { look: StylingLook; index: number; openImages: (images: LightboxItem[], i: number) => void }) {
  const n = String(index + 1).padStart(2, "0");
  const flip = index % 2 === 1;
  const name = `${look.title[0]} ${look.title[1]}`;
  const accent = look.colors.accent;
  const finals = look.finals.map((src, i) => ({ src, label: `${name} · final ${i + 1}` }));
  const boards = [
    ...look.moodboards.map((src, i) => ({ src, label: `${name} · moodboard ${i + 1}` })),
    ...(look.lookBoard ? [{ src: look.lookBoard, label: `${name} · the look` }] : []),
    ...(look.accessories ? [{ src: look.accessories, label: `${name} · accessories` }] : []),
  ];
  const notes = look.keywords.slice(0, 7);
  const single = look.moodboards.length === 1 && !look.lookBoard;
  const meta = [`Look ${n}`, look.kind, look.location].filter(Boolean).join(" · ");

  return (
    <article id={look.id} className="scroll-mt-20">
      {/* ---------------- Page 1: concept ---------------- */}
      <section className="relative text-ivory" style={{ background: look.colors.concept, ...paperTexture }}>
        <div className="max-w-[1180px] mx-auto px-5 md:px-10 py-12 md:py-16 grid md:grid-cols-12 gap-10 md:gap-8 items-center">
          {/* collage + notes */}
          <div className={`md:col-span-7 flex ${flip ? "md:order-2 flex-row-reverse" : ""}`}>
            <ul className={`hidden md:flex flex-col justify-around py-6 w-[118px] shrink-0 ${flip ? "items-start" : "items-end"}`}>
              {notes.map((k) => (
                <li key={k} className={`flex items-center gap-2 f-type text-[10.5px] text-ivory/75 ${flip ? "flex-row-reverse" : ""}`}>
                  <span className={flip ? "text-left" : "text-right"}>{k}</span>
                  <span className="w-7 h-px bg-ivory/45" />
                </li>
              ))}
            </ul>

            {single ? (
              <div className="relative flex-1 flex justify-center">
                <div
                  className="w-full max-w-[540px] drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
                  style={
                    look.boardMask
                      ? {
                          maskImage: look.boardMask.image,
                          maskSize: look.boardMask.size,
                          maskPosition: look.boardMask.position,
                          maskRepeat: "no-repeat",
                          WebkitMaskImage: look.boardMask.image,
                          WebkitMaskSize: look.boardMask.size,
                          WebkitMaskPosition: look.boardMask.position,
                          WebkitMaskRepeat: "no-repeat",
                        }
                      : undefined
                  }
                >
                  <Photo src={look.moodboards[0]} alt={`${name} moodboard`} onOpen={() => openImages(boards, 0)} className="w-full" />
                </div>
              </div>
            ) : (
            <div className="relative flex-1 aspect-[10/8.4]">
              {look.moodboards[0] && (
                <div className="absolute right-0 top-0 w-[86%] rotate-[-1.4deg]">
                  <span aria-hidden className="absolute -top-2.5 left-8 z-10 w-16 h-5 bg-[#E8DCC0]/85 rotate-[-4deg]" />
                  <Photo src={look.moodboards[0]} alt={`${name} moodboard`} onOpen={() => openImages(boards, 0)} className="w-full shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]" />
                </div>
              )}
              {look.moodboards[1] && (
                <div className="absolute left-0 bottom-[2%] w-[60%] rotate-[2.2deg] bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]">
                  <Photo src={look.moodboards[1]} alt={`${name} moodboard 2`} onOpen={() => openImages(boards, 1)} className="w-full" />
                </div>
              )}
              {look.accessories && (
                <div className="absolute left-[2%] -top-[3%] z-10 w-[34%] bg-white p-1 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)] -rotate-[4deg]">
                  <Photo src={look.accessories} alt={`${name}: accessories`} onOpen={() => openImages(boards, boards.length - 1)} className="w-full" />
                </div>
              )}
              {look.lookBoard && (
                <>
                  <div className="absolute right-[1%] -bottom-[4%] w-[33%] bg-[#F7F2EA] p-2 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)] rotate-[3.5deg]">
                    <Photo src={look.lookBoard} alt={`${name}: the pieces`} onOpen={() => openImages(boards, look.moodboards.length)} className="w-full" />
                  </div>
                  <span className="f-script absolute right-[4%] -bottom-[13%] z-10 text-[26px] md:text-[30px] leading-none rotate-[-4deg]" style={{ color: accent }}>
                    the look
                  </span>
                </>
              )}
            </div>
            )}
          </div>

          {/* title + text */}
          <div className={`md:col-span-5 ${flip ? "md:order-1 md:text-left" : "md:text-right"}`}>
            <p className="f-type text-[10.5px] uppercase tracking-[0.1em] text-ivory/55">
              {meta}
            </p>
            <h2 className="no-reveal mt-2 leading-[0.8]">
              <span className="f-script block text-[clamp(3.6rem,7.4vw,6.2rem)] -mb-[0.12em]" style={{ color: accent }}>
                {look.title[0]}
              </span>
              <span
                className="f-condensed inline-block uppercase text-[clamp(1.6rem,3vw,2.4rem)] tracking-[0.04em] px-6 py-1 rounded-[50%] border-2 text-[#F6EBD9]"
                style={{ borderColor: accent }}
              >
                {look.title[1]}
              </span>
            </h2>

            <p className="mt-6 f-bodoni text-[14.5px] leading-[1.6] text-ivory/85">{look.concept[0]}</p>
            {look.concept.slice(1).map((c) => (
              <p key={c} className="mt-3 f-type text-[11.5px] leading-[1.65] text-ivory/60">
                {c}
              </p>
            ))}

            <div className="mt-6 pt-5 border-t border-ivory/15">
              <p className="f-type text-[10.5px] uppercase tracking-[0.1em]" style={{ color: accent }}>
                How I worked · styling & creative direction
              </p>
              {look.process.map((p) => (
                <p key={p} className="mt-2.5 f-type text-[11.5px] leading-[1.65] text-ivory/75">
                  {p}
                </p>
              ))}
            </div>

            <div className={`mt-5 flex gap-1 ${flip ? "" : "md:justify-end"}`}>
              {look.palette.map((c) => (
                <span key={c.hex} title={c.name} className="w-6 h-6 rounded-full ring-1 ring-ivory/20" style={{ background: c.hex }} />
              ))}
            </div>
          </div>

          {/* keywords on phones */}
          <ul className="md:hidden flex flex-wrap gap-1.5 -mt-4">
            {notes.map((k) => (
              <li key={k} className="f-type text-[10.5px] px-2 py-1 rounded-full border border-ivory/25 text-ivory/75">
                {k}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Page 2: final frames ---------------- */}
      <section className="relative text-ivory" style={{ background: look.colors.finals, ...paperTexture }}>
        <div className="max-w-[980px] mx-auto px-5 md:px-10 pt-10 pb-12 md:pt-11 md:pb-14">
          <div className={`flex items-end justify-between gap-4 mb-5 ${flip ? "flex-row-reverse" : ""}`}>
            <p className="f-script text-[34px] md:text-[44px] leading-none" style={{ color: accent }}>
              final frames
            </p>
            <p className={`f-type text-[10.5px] uppercase tracking-[0.1em] text-ivory/60 ${flip ? "" : "text-right"}`}>
              {finals.length} images
              <br />
              {look.credits ? look.credits.map((c) => `${c.role}: ${c.name}`).join(" · ") : look.location ?? look.kind}
            </p>
          </div>

          {finals.length === 5 ? (
            <div className="grid grid-cols-2 md:grid-cols-[1fr_2fr_1fr] gap-2 md:gap-2.5 items-start">
              <Photo src={finals[0].src} alt={finals[0].label} onOpen={() => openImages(finals, 0)} className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 md:row-span-2" />
              {finals.slice(1).map((f, i) => (
                <Photo key={f.src} src={f.src} alt={f.label} onOpen={() => openImages(finals, i + 1)} className={sideSlots[i]} />
              ))}
            </div>
          ) : (
            <div className="columns-2 md:columns-3 gap-2 md:gap-2.5 md:max-w-[880px] md:mx-auto">
              {finals.map((f, i) => (
                <Photo key={f.src} src={f.src} alt={f.label} onOpen={() => openImages(finals, i)} className="w-full mb-2 md:mb-2.5 break-inside-avoid" />
              ))}
            </div>
          )}
        </div>
      </section>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function StylingBook() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const openImages = useCallback((images: LightboxItem[], index: number) => setLightbox({ images, index }), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const moveLightbox = useCallback(
    (d: number) => setLightbox((s) => (s ? { ...s, index: (s.index + d + s.images.length) % s.images.length } : s)),
    []
  );

  return (
    <section data-bg="noir" className="relative min-h-screen pt-24 text-ivory" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(179,38,30,0.16), transparent 50%)" }}>
      {/* Intro */}
      <div className="max-w-[1180px] mx-auto px-5 md:px-10 mb-14 md:mb-16 grid md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-7">
          <p className="f-type text-[11px] uppercase tracking-[0.08em] text-ivory/55 mb-3">Works / Styling</p>
          <h1 className="no-reveal leading-[0.9]">
            <span className="f-bodoni uppercase text-[clamp(2.4rem,5vw,3.8rem)] tracking-[-0.02em]">Styling</span>
            <span className="f-bodoni font-light text-[clamp(2.4rem,5vw,3.8rem)] mx-1 text-ivory/50">/</span>
            <span className="f-script text-[clamp(2.7rem,5.6vw,4.3rem)] text-[#E0574B]">Archive</span>
          </h1>
          <p className="mt-3 f-bodoni italic text-[15px] text-ivory/70 max-w-md">
            Three looks, each from the first concept board to the final frame: the idea, how I styled and directed it, and what we made.
          </p>
        </div>
        <ol className="md:col-span-5 border-t border-ivory/15">
          {Array.from({ length: Math.max(3, stylingLooks.length) }).map((_, i) => {
            const l = stylingLooks[i];
            return (
              <li key={i} className="border-b border-ivory/15">
                {l ? (
                  <a href={`#${l.id}`} className="flex items-baseline gap-3 py-2 group">
                    <span className="f-type text-[10px] text-ivory/45">[{String(i + 1).padStart(2, "0")}]</span>
                    <span className={`f-bodoni text-[18px] flex-1 group-hover:text-[#E0574B] transition-colors ${i % 2 ? "italic" : ""}`}>
                      {l.title[0]} {l.title[1]}
                    </span>
                    <span className="f-type text-[10px] uppercase text-ivory/45">{l.kind}</span>
                  </a>
                ) : (
                  <span className="flex items-baseline gap-3 py-2 text-ivory/30">
                    <span className="f-type text-[10px]">[{String(i + 1).padStart(2, "0")}]</span>
                    <span className="f-bodoni italic text-[18px]">Coming soon</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {stylingLooks.map((look, i) => (
        <LookSpread key={look.id} look={look} index={i} openImages={openImages} />
      ))}

      <div className="relative py-14 flex justify-center">
        <Link
          href="/#work"
          className="f-type text-[11px] uppercase tracking-[0.08em] text-ivory/70 hover:text-ivory px-5 py-2.5 rounded-full border border-ivory/25 hover:border-ivory/50 transition-colors"
        >
          ← Back to works
        </Link>
      </div>

      <Lightbox state={lightbox} onClose={closeLightbox} onMove={moveLightbox} />
    </section>
  );
}
