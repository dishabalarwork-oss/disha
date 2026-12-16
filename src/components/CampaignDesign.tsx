"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import Lightbox, { type LightboxItem, type LightboxState } from "@/components/Lightbox";
import { campaign as c } from "@/content/campaign";
import Reveal from "@/components/Reveal";

// ============================================================================
// CAMPAIGN DESIGN — Meghalaya. The page is built like a journey: a dotted
// marigold "Adventure Trail" runs through it, and each part of the brand is a
// stop along the way. Text and images live in src/content/campaign.ts.
// ============================================================================

const FOREST = "#113023"; // the manual's forest green as it prints (matches the logo artwork)
const MARIGOLD = "#F6C358";
const CREAM = "#FDF5E6";
const GOLD = "#B8862B"; // marigold, darkened for text on light backgrounds

const wrap = "max-w-[1240px] mx-auto px-5 md:px-10";
const h2 = "font-light text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.12] tracking-[-0.025em]";
const h3 = "font-light text-[clamp(1.7rem,2.6vw,2.4rem)] leading-[1.1] tracking-[-0.03em]";
const v = (o: Record<string, string>) => o as CSSProperties;

function Label({ n, children, light = false }: { n?: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] ${light ? "text-white/65" : "text-[#113023]/60"}`}>
      <span className="h-px w-6" style={{ background: MARIGOLD }} />
      {n && <span style={{ color: light ? MARIGOLD : GOLD }}>{n}</span>}
      {children}
    </p>
  );
}

/** The Adventure Trail: a dotted, winding line that draws itself, with an optional checkpoint */
function Trail({ className = "", label, at = 37.9, color = MARIGOLD, delay = 0, light = true }: { className?: string; label?: string; at?: number; color?: string; delay?: number; light?: boolean }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="cd-draw block w-full h-full overflow-visible" style={v({ "--d": `${delay}ms` })}>
        <path
          d="M0 78 C 140 20, 290 112, 455 60 S 760 8, 905 62 S 1110 104, 1200 46"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeDasharray="8 10"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {label && (
        <span className="cd-up absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={v({ left: `${at}%`, top: "50%", "--d": `${delay + 900}ms` })}>
          <span className="w-4 h-4 rounded-full border-2 grid place-items-center" style={{ borderColor: color, background: light ? FOREST : "#fff" }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
          </span>
          <span className={`absolute top-6 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.22em] ${light ? "text-white/70" : "text-[#113023]/60"}`}>{label}</span>
        </span>
      )}
    </div>
  );
}

/** A photo that opens inside a headline line, like a word */
function Pill({ src, delay, w = "1.7em" }: { src: string; delay: number; w?: string }) {
  return (
    <span className="cd-pill inline-block h-[0.74em] align-[-0.04em] rounded-full overflow-hidden mx-[0.08em]" style={v({ "--d": `${delay}ms`, "--w": w })}>
      <img src={src} alt="" className="h-full w-full object-cover" />
    </span>
  );
}

/* --------------------------------------------------------------- brochure */
type Fold = "folded" | "outside" | "inside";

function Brochure({ view, setView }: { view: Fold; setView: (f: Fold) => void }) {
  // One face of a panel: a third of the flat artwork
  const face = (key: string, src: string, third: number, show: boolean) => (
    <div
      key={key}
      className="absolute inset-0 transition-opacity duration-700"
      style={{ backgroundImage: `url(${src})`, backgroundSize: "300% 100%", backgroundPosition: `${third * 50}% 0`, opacity: show ? 1 : 0 }}
    />
  );
  const folded = view === "folded";
  return (
    <div className="relative w-full" style={{ aspectRatio: "1612 / 1139", perspective: "2400px" }}>
      <div className="absolute inset-0 flex" style={{ filter: "drop-shadow(0 30px 40px rgba(17,48,35,.22))" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="relative h-full w-1/3 transition-transform duration-[1100ms] ease-[cubic-bezier(.2,.75,.2,1)]"
            style={{
              transformOrigin: i === 0 ? "right center" : i === 2 ? "left center" : "center",
              transform: folded && i !== 1 ? `rotateY(${i === 0 ? 92 : -92}deg)` : "none",
              transitionDelay: folded ? "0ms" : i === 1 ? "0ms" : "250ms",
              boxShadow: folded && i === 1 ? "7px 7px 0 #E9E2D3, 14px 14px 0 #DCD3C1" : "none",
            }}
          >
            {face("in", c.brochure.inside, i, view === "inside")}
            {face("out", c.brochure.outside, i, view === "outside")}
            {i === 1 && face("cover", c.brochure.outside, 2, folded)}
            {/* paper creases */}
            <div
              key="crease"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  i === 0
                    ? "linear-gradient(90deg, transparent 88%, rgba(0,0,0,.10))"
                    : i === 2
                    ? "linear-gradient(270deg, transparent 88%, rgba(0,0,0,.10))"
                    : folded
                    ? "none"
                    : "linear-gradient(90deg, rgba(0,0,0,.06), transparent 10%, transparent 90%, rgba(0,0,0,.06))",
              }}
            />
          </div>
        ))}
      </div>
      {folded && (
        <button onClick={() => setView("inside")} className="absolute inset-0 m-auto w-1/3 h-full" aria-label="Unfold the brochure">
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#113023]" style={{ background: MARIGOLD }}>
            Tap to unfold
          </span>
        </button>
      )}
    </div>
  );
}

/* -------------------------------------------------------- instagram phone */
function Phone({ index, setIndex, scroller }: { index: number; setIndex: (i: number) => void; scroller: React.RefObject<HTMLDivElement | null> }) {
  const onScroll = () => {
    const el = scroller.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  return (
    <div className="mx-auto w-[min(310px,80vw)] rounded-[48px] bg-[#0f0f0f] p-[10px] shadow-[0_50px_90px_-40px_rgba(17,48,35,.6)]">
      <div className="rounded-[38px] overflow-hidden bg-white text-[#111]">
        <div className="flex items-center justify-between px-7 pt-3 pb-1 text-[11px] font-semibold">
          <span>9:41</span>
          <span className="h-[18px] w-[72px] rounded-full bg-[#0f0f0f]" />
          <span className="flex gap-1">
            <span className="w-3.5 h-2 rounded-[2px] border border-[#111]" />
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2">
          <span className="w-7 h-7 rounded-full overflow-hidden ring-1 ring-black/10 grid place-items-center" style={{ background: "#F6F3F4" }}>
            <img src={c.logo.symbol} alt="" className="h-[80%] w-auto mix-blend-multiply" />
          </span>
          <span className="text-[12px] font-semibold">meghalaya</span>
          <span className="ml-auto text-[14px] leading-none tracking-widest">···</span>
        </div>
        <div ref={scroller} onScroll={onScroll} className="cd-scroll flex overflow-x-auto snap-x snap-mandatory">
          {c.carousel.map((s) => (
            <img key={s.src} loading="lazy" decoding="async" src={s.src} alt={s.title} className="block w-full shrink-0 basis-full snap-start h-auto" />
          ))}
        </div>
        <div className="relative flex items-center gap-3 px-3 py-2.5">
          {/* heart, comment, share */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><path d="M20 12a8 8 0 1 1-3.3-6.5L21 4l-1.2 4.2A8 8 0 0 1 20 12z" /></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" /></svg>
          <span className="absolute left-1/2 -translate-x-1/2 flex gap-1">
            {c.carousel.map((_, i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full transition-colors" style={{ background: i === index ? "#0A91C7" : "#d4d4d4" }} />
            ))}
          </span>
          <svg className="ml-auto" width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
        </div>
        <p className="px-3 pb-5 text-[11.5px] leading-snug">
          <b>meghalaya</b> How far would you go? Seven slides, one journey.
        </p>
      </div>
    </div>
  );
}

/* ================================================================== page */
export default function CampaignDesign() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const open = useCallback((images: LightboxItem[], index: number) => setLightbox({ images, index }), []);
  const close = useCallback(() => setLightbox(null), []);
  const move = useCallback((d: number) => setLightbox((s) => (s ? { ...s, index: (s.index + d + s.images.length) % s.images.length } : s)), []);

  // brochure: unfolds by itself the first time it is seen
  const [fold, setFold] = useState<Fold>("folded");
  const brochureRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = brochureRef.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          t = setTimeout(() => setFold((f) => (f === "folded" ? "inside" : f)), 900);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  // magazine: a stack of spreads, front first
  const [order, setOrder] = useState([0, 1, 2]);
  const bringFront = (i: number) => setOrder((o) => [i, ...o.filter((x) => x !== i)]);
  const nextSpread = () => setOrder((o) => [...o.slice(1), o[0]]);
  const spreads = c.magazine.map((s) => ({ src: s.src, label: s.title }));

  // instagram
  const [slide, setSlide] = useState(0);
  const phoneScroller = useRef<HTMLDivElement>(null);
  const goSlide = (i: number) => {
    const el = phoneScroller.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  // billboards
  const roadRef = useRef<HTMLDivElement>(null);
  const roadBy = (dir: number) => {
    const el = roadRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };
  const billboards = c.billboards.map((b, i) => ({ src: b.src, label: `Billboard 0${i + 1}` }));

  const marquee = [c.name, "✳", c.tagline, "✳", c.question, "✳"];

  return (
    <div className="no-reveal no-gsap f-poppins text-[#113023] overflow-x-clip">
      {/* ============================ HERO ============================ */}
      <section data-bg="forest" className="text-[#FDF5E6]" style={{ background: FOREST }}>
        <Reveal className={`${wrap} pt-32 md:pt-36 pb-12 md:pb-14`} threshold={0}>
          <p className="cd-up text-[10.5px] font-medium uppercase tracking-[0.24em] text-white/50">Campaign Design · Meghalaya Tourism · {c.year}</p>
          <h1 className="no-reveal cd-up mt-6 font-light leading-[1.12] tracking-[-0.03em] text-[clamp(1.9rem,4vw,3.4rem)]" style={v({ "--d": "120ms" })}>
            How far <Pill src={c.photos.overlook} delay={500} w="1.6em" /> would you{" "}
            <em className="f-bodoni italic font-normal" style={{ color: MARIGOLD }}>
              go?
            </em>
          </h1>
          <div className="cd-up mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-5" style={v({ "--d": "300ms" })}>
            <img src={c.logo.reversed} alt="Meghalaya, Where Adventure grows" className="h-[34px] w-auto mix-blend-screen" style={{ filter: "contrast(1.35)" }} />
            <p className="max-w-[340px] text-[12.5px] leading-[1.65] text-white/60">{c.summary}</p>
          </div>
        </Reveal>
      </section>

      {/* ============================ BRIEF ============================ */}
      <section style={{ background: MARIGOLD }}>
        <Reveal className={`${wrap} py-14 md:py-16 grid md:grid-cols-3 gap-8 md:gap-12`}>
          {c.brief.map((b, i) => (
            <div key={b.title} className="cd-up" style={v({ "--d": `${i * 120}ms` })}>
              <h3 className="no-reveal flex items-baseline gap-3 font-semibold uppercase text-[clamp(1.25rem,1.8vw,1.6rem)] tracking-[-0.01em]">
                <span className="text-[11px] font-medium">0{i + 1}</span>
                {b.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.65] max-w-[330px]">{b.text}</p>
            </div>
          ))}
        </Reveal>
        <div className="overflow-hidden text-[#FDF5E6]" style={{ background: FOREST }} aria-hidden>
          <div className="campaign-marquee flex w-max whitespace-nowrap py-3">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center gap-6 pr-6">
                {[...marquee, ...marquee, ...marquee].map((w, i) => (
                  <span key={i} className={`text-[clamp(1rem,1.6vw,1.35rem)] font-light ${w === "✳" ? "text-[#F6C358]" : w === c.question ? "f-bodoni italic" : ""}`}>
                    {w}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ IDENTITY ============================ */}
      <section data-bg="cream" className="py-20 md:py-28" style={{ background: CREAM }}>
        <div className={wrap}>
          <Reveal className="mb-10 md:mb-14">
            <div className="cd-up">
              <Label n="01">Identity</Label>
              <h2 className={`no-reveal mt-4 ${h2}`}>
                A symbol <em className="f-bodoni italic font-normal" style={{ color: GOLD }}>grown</em> from the land.
              </h2>
            </div>
          </Reveal>

          {/* the symbol, with its parts labelled */}
          <Reveal className="relative" style={v({ "--I": "clamp(190px, 19vw, 270px)" })} threshold={0.3}>
            <img loading="lazy" decoding="async" src={c.logo.symbol} alt="The Meghalaya symbol" className="cd-up relative block mx-auto mix-blend-multiply" style={{ width: "var(--I)", filter: "brightness(1.06)" }} />
            {c.symbolParts.map((p, i) => {
              const left = p.side === "left";
              const lineStyle: CSSProperties = left
                ? { top: `${p.y}%`, left: "calc(50% - var(--I) / 2 - 32px)", width: `calc(var(--I) * ${p.x / 100} + 32px)` }
                : { top: `${p.y}%`, left: `calc(50% - var(--I) / 2 + var(--I) * ${p.x / 100})`, width: `calc(var(--I) * ${1 - p.x / 100} + 32px)` };
              return (
                <div key={p.name} className="hidden md:block">
                  <div className="cd-draw absolute h-px z-10" style={{ ...lineStyle, background: "rgba(17,48,35,.4)", ...v({ "--d": `${500 + i * 150}ms` }) }}>
                    <span className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-[#113023]" style={{ [left ? "right" : "left"]: -5, background: MARIGOLD }} />
                  </div>
                  <div
                    className={`cd-up absolute -translate-y-1/2 w-[200px] ${left ? "text-right" : "text-left"}`}
                    style={{ top: `${p.y}%`, ...(left ? { right: "calc(50% + var(--I) / 2 + 44px)" } : { left: "calc(50% + var(--I) / 2 + 44px)" }), ...v({ "--d": `${700 + i * 150}ms` }) }}
                  >
                    <p className="text-[14px] font-medium leading-none">{p.name}</p>
                    <p className="mt-1 text-[12px] leading-[1.5] text-[#113023]/60">{p.text}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
          {/* phones: the parts as a short list */}
          <ul className="md:hidden mt-8 grid grid-cols-2 gap-x-5 gap-y-4">
            {c.symbolParts.map((p) => (
              <li key={p.name} className="border-t border-[#113023]/15 pt-2.5">
                <p className="text-[13.5px] font-medium">{p.name}</p>
                <p className="mt-0.5 text-[12px] leading-[1.5] text-[#113023]/60">{p.text}</p>
              </li>
            ))}
          </ul>

          <Reveal className="mt-14 md:mt-20 grid md:grid-cols-12 gap-3">
            <div className="cd-up md:col-span-7 rounded-2xl grid place-items-center px-8 py-12 md:py-14" style={{ background: FOREST }}>
              <img loading="lazy" decoding="async" src={c.logo.onGreen} alt="Meghalaya logo, gold on forest green" className="w-full max-w-[400px] h-auto" />
            </div>
            <div className="cd-up md:col-span-5 rounded-2xl p-7 md:p-8 flex flex-col justify-between gap-8" style={v({ background: MARIGOLD, "--d": "150ms" })}>
              <p className="text-[10.5px] font-medium uppercase tracking-[0.24em]">Brand promise</p>
              <p className="font-medium text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.1] tracking-[-0.02em]">
                Go further.
                <br />
                <span className="f-bodoni italic font-normal">Come back with more.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ COLOUR & TYPE ============================ */}
      <section data-bg="paper" className="bg-white py-16 md:py-20">
        <Reveal className={`${wrap} grid md:grid-cols-12 gap-10 md:gap-12 items-center`}>
          <div className="md:col-span-5 cd-up">
            <Label n="02">Colour & type</Label>
            <h2 className={`no-reveal mt-4 ${h2}`}>
              The palette <em className="f-bodoni italic font-normal" style={{ color: GOLD }}>is</em> the landscape.
            </h2>
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {c.colours.map((col) => (
                <li key={col.name} className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: col.hex }} />
                  <span className="text-[12px] leading-tight">
                    {col.name} <span className="text-[#113023]/45">{col.hex}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex gap-8 border-t border-[#113023]/10 pt-5">
              <p className="flex items-baseline gap-2.5">
                <span className="font-light text-[28px] leading-none">Aa</span>
                <span className="text-[11.5px] text-[#113023]/60">Poppins</span>
              </p>
              <p className="flex items-baseline gap-2.5">
                <span className="f-bodoni italic text-[30px] leading-none" style={{ color: GOLD }}>
                  Aa
                </span>
                <span className="text-[11.5px] text-[#113023]/60">Didot Italic</span>
              </p>
            </div>
          </div>
          <div className="md:col-span-7 cd-up rounded-2xl overflow-hidden ring-1 ring-[#113023]/10" style={v({ "--d": "150ms" })}>
            <svg viewBox="0 0 1200 520" className="block w-full h-auto" role="img" aria-label="The brand colours drawn as a Meghalaya landscape">
              <defs>
                <linearGradient id="cd-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#FDF5E6" />
                </linearGradient>
              </defs>
              <rect width="1200" height="520" fill="url(#cd-sky)" />
              <circle cx="860" cy="150" r="62" fill="#F6C358" />
              <path d="M0 300 C 120 230, 220 250, 320 272 C 450 200, 560 190, 700 252 C 820 212, 950 200, 1050 240 C 1120 226, 1170 232, 1200 240 L1200 520 L0 520 Z" fill="#84A453" />
              <path d="M0 362 C 140 300, 260 330, 380 352 C 520 292, 640 300, 760 342 C 900 300, 1040 310, 1200 332 L1200 520 L0 520 Z" fill="#06371D" />
              <path d="M560 352 C 600 380, 500 402, 580 424 C 660 446, 540 470, 610 520 L 700 520 C 620 472, 740 444, 660 420 C 580 398, 670 380, 620 350 Z" fill="#0A91C7" />
              <path d="M0 452 C 200 422, 400 442, 600 452 C 800 462, 1000 432, 1200 446 L1200 520 L0 520 Z" fill="#63391E" />
              <path d="M40 482 C 240 455, 420 498, 640 470 S 980 440, 1180 478" fill="none" stroke="#F6C358" strokeWidth="2" strokeDasharray="8 10" strokeLinecap="round" />
            </svg>
          </div>
        </Reveal>
      </section>

      {/* ============================ GRAPHIC LANGUAGE ============================ */}
      <section data-bg="forest" className="text-[#FDF5E6] py-20 md:py-28 overflow-hidden" style={{ background: FOREST }}>
        <div className={wrap}>
          <Reveal className="grid md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-7 cd-up">
              <Label n="03" light>
                Graphic language
              </Label>
              <h2 className={`no-reveal mt-4 ${h2}`}>
                Follow the <em className="f-bodoni italic font-normal" style={{ color: MARIGOLD }}>trail.</em>
              </h2>
            </div>
            <p className="cd-up md:col-span-4 md:col-start-9 text-[13px] leading-[1.7] text-white/65" style={v({ "--d": "150ms" })}>
              {c.trailText}
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-8 md:mt-10">
          <Trail className="h-[60px] md:h-[90px]" label="Start" at={37.9} />
        </Reveal>
        <Reveal className={`${wrap} mt-12 md:mt-14 grid grid-cols-4 md:grid-cols-8 gap-x-3 gap-y-6`}>
          {c.icons.map((ic, i) => (
            <figure key={ic.name} className="cd-up flex flex-col items-center" style={v({ "--d": `${i * 60}ms` })}>
              <span
                className="aspect-square w-full max-w-[92px] rounded-full border-2 border-dashed border-[#F6C358]/50 grid place-items-center transition-transform duration-500 hover:rotate-0 hover:scale-105"
                style={{ transform: `rotate(${[-8, 5, -4, 9, -6, 4, -9, 6][i]}deg)`, background: "#fff" }}
              >
                <img loading="lazy" decoding="async" src={ic.src} alt="" className="w-[70%] h-auto mix-blend-multiply" />
              </span>
              <figcaption className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-center text-white/70">{ic.name}</figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      {/* ============================ PART TWO ============================ */}
      <section data-bg="forest" className="relative min-h-[65svh] grid place-items-center overflow-hidden text-center text-white">
        <img loading="lazy" decoding="async" src={c.photos.lakeMist} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(17,48,35,.25), rgba(17,48,35,.55) 60%, rgba(17,48,35,.95))" }} />
        <Reveal className="relative px-5 py-24">
          <div className="cd-up flex justify-center">
            <Label light>Part two · The campaign</Label>
          </div>
          <h2 className="no-reveal cd-up mt-6 font-light text-[clamp(2.2rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.04em]" style={v({ "--d": "150ms" })}>
            One question,
            <br />
            <em className="f-bodoni italic font-normal" style={{ color: MARIGOLD }}>
              asked everywhere.
            </em>
          </h2>
          <p className="cd-up mt-6 mx-auto max-w-[380px] text-[13.5px] leading-[1.7] text-white/80" style={v({ "--d": "300ms" })}>
            Billboards, a brochure, a magazine and Instagram, each asking about a different kind of adventure.
          </p>
        </Reveal>
      </section>

      {/* ============================ BILLBOARDS ============================ */}
      <section data-bg="forest" className="text-[#FDF5E6] pt-20 md:pt-28 pb-24 md:pb-32" style={{ background: FOREST }}>
        <Reveal className={`${wrap} flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-14`}>
          <div className="cd-up">
            <Label n="04" light>
              Out of home
            </Label>
            <h3 className={`no-reveal mt-4 ${h3}`}>
              Three stops <em className="f-bodoni italic font-normal" style={{ color: MARIGOLD }}>on the road.</em>
            </h3>
          </div>
          <div className="cd-up flex gap-2" style={v({ "--d": "150ms" })}>
            {[-1, 1].map((d) => (
              <button key={d} onClick={() => roadBy(d)} className="w-12 h-12 rounded-full border border-white/25 hover:bg-[#F6C358] hover:text-[#113023] hover:border-transparent transition-colors" aria-label={d < 0 ? "Previous billboard" : "Next billboard"}>
                {d < 0 ? "←" : "→"}
              </button>
            ))}
          </div>
        </Reveal>
        <div ref={roadRef} className="cd-scroll overflow-x-auto snap-x snap-mandatory">
          <div className="relative flex w-max gap-6 md:gap-10 px-5 md:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] pb-16">
            {/* the road */}
            <div className="absolute left-0 right-0 bottom-6 border-t-2 border-dashed border-[#F6C358]/60" />
            {c.billboards.map((b, i) => (
              <figure key={b.src} className="relative snap-center shrink-0 w-[min(84vw,980px)]">
                <button onClick={() => open(billboards, i)} className="block w-full" aria-label={`Enlarge billboard ${i + 1}`}>
                  <img loading="lazy" decoding="async" src={b.src} alt={`Billboard: How far would you go ${b.line}`} className="block w-full h-auto shadow-[0_40px_70px_-35px_rgba(0,0,0,.7)]" />
                </button>
                <figcaption className="mt-5 flex items-baseline gap-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.22em]" style={{ color: MARIGOLD }}>
                    Stop 0{i + 1}
                  </span>
                  <span className="f-bodoni italic text-[clamp(1.2rem,2vw,1.6rem)] text-white/85">{b.line}</span>
                </figcaption>
                <span className="absolute -bottom-[46px] left-0 w-4 h-4 rounded-full border-2 grid place-items-center" style={{ borderColor: MARIGOLD, background: FOREST }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: MARIGOLD }} />
                </span>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ BROCHURE ============================ */}
      <section data-bg="paper" className="bg-white py-24 md:py-36">
        <div className={`${wrap} grid md:grid-cols-12 gap-12 md:gap-10 items-center`}>
          <Reveal className="md:col-span-4">
            <div className="cd-up">
              <Label n="05">Print</Label>
              <h3 className={`no-reveal mt-4 ${h3}`}>
                A brochure that <em className="f-bodoni italic font-normal" style={{ color: GOLD }}>unfolds into a map.</em>
              </h3>
              <p className="mt-5 text-[13.5px] leading-[1.7] text-[#113023]/70">{c.brochure.text}</p>
            </div>
            <div className="cd-up mt-8 inline-flex rounded-full p-1 ring-1 ring-[#113023]/15" style={v({ "--d": "150ms" })}>
              {(["folded", "outside", "inside"] as Fold[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFold(f)}
                  className="rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
                  style={fold === f ? { background: FOREST, color: "#fff" } : undefined}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
          <div ref={brochureRef} className="md:col-span-8">
            <Brochure view={fold} setView={setFold} />
          </div>
        </div>
      </section>

      {/* ============================ MAGAZINE ============================ */}
      <section data-bg="cream" className="py-24 md:py-36" style={{ background: CREAM }}>
        <div className={`${wrap} grid md:grid-cols-12 gap-12 md:gap-10 items-center`}>
          <Reveal className="md:col-span-4 md:order-2 md:col-start-9">
            <div className="cd-up">
              <Label n="06">Editorial</Label>
              <h3 className={`no-reveal mt-4 ${h3}`}>
                Photography leads, <em className="f-bodoni italic font-normal" style={{ color: GOLD }}>type stays quiet.</em>
              </h3>
              <p className="mt-5 text-[13.5px] leading-[1.7] text-[#113023]/70">Three spreads from the Meghalaya magazine feature.</p>
            </div>
            <ol className="mt-8 border-t border-[#113023]/15">
              {c.magazine.map((s, i) => (
                <li key={s.src} className="border-b border-[#113023]/15">
                  <button onClick={() => bringFront(i)} className="w-full flex items-center gap-4 py-3.5 text-left group">
                    <span className="text-[11px] font-semibold" style={{ color: GOLD }}>
                      0{i + 1}
                    </span>
                    <span className={`text-[15px] transition-all ${order[0] === i ? "font-medium translate-x-1" : "text-[#113023]/55 group-hover:text-[#113023]"}`}>{s.title}</span>
                    {order[0] === i && <span className="ml-auto w-2 h-2 rounded-full" style={{ background: MARIGOLD }} />}
                  </button>
                </li>
              ))}
            </ol>
            <button onClick={nextSpread} className="mt-6 rounded-full px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white" style={{ background: FOREST }}>
              Turn the page →
            </button>
          </Reveal>
          <div className="md:col-span-8 md:order-1 pt-[8%] pr-[8%]">
            <div className="relative w-full" style={{ aspectRatio: "1.43" }}>
              {c.magazine.map((s, i) => {
                const rank = order.indexOf(i);
                return (
                  <button
                    key={s.src}
                    onClick={() => (rank === 0 ? open(spreads, i) : bringFront(i))}
                    className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.75,.2,1)]"
                    style={{
                      transform: ["translate(0,0) rotate(-1.5deg)", "translate(5%,-5%) rotate(2deg) scale(.95)", "translate(10%,-10%) rotate(5deg) scale(.9)"][rank],
                      zIndex: 3 - rank,
                    }}
                    aria-label={rank === 0 ? `Enlarge spread: ${s.title}` : `Show spread: ${s.title}`}
                  >
                    <img loading="lazy" decoding="async" src={s.src} alt={s.title} className="w-full h-full object-contain" style={{ filter: "drop-shadow(0 26px 36px rgba(17,48,35,.28))" }} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================ INSTAGRAM ============================ */}
      <section data-bg="paper" className="bg-white pt-24 md:pt-36 pb-16">
        <div className={`${wrap} grid md:grid-cols-12 gap-14 md:gap-10 items-center`}>
          <div className="md:col-span-5">
            <Phone index={slide} setIndex={setSlide} scroller={phoneScroller} />
          </div>
          <Reveal className="md:col-span-6 md:col-start-7">
            <div className="cd-up">
              <Label n="07">Social</Label>
              <h3 className={`no-reveal mt-4 ${h3}`}>
                Seven slides, <em className="f-bodoni italic font-normal" style={{ color: GOLD }}>one journey.</em>
              </h3>
              <p className="mt-5 text-[13.5px] leading-[1.7] text-[#113023]/70 max-w-[460px]">A swipeable carousel. Tap a title to jump to it.</p>
            </div>
            <ol className="mt-8 grid sm:grid-cols-2 gap-x-6">
              {c.carousel.map((s, i) => (
                <li key={s.src}>
                  <button onClick={() => goSlide(i)} className="w-full flex items-center gap-3 py-2.5 border-b border-[#113023]/12 text-left">
                    <span className="w-2.5 h-2.5 shrink-0 rounded-full border-2 transition-colors" style={{ borderColor: MARIGOLD, background: slide === i ? MARIGOLD : "transparent" }} />
                    <span className={`text-[14px] transition-colors ${slide === i ? "font-medium" : "text-[#113023]/55"}`}>{s.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        {/* laid side by side, the slides read as one panorama */}
        <Reveal className="mt-20 md:mt-28">
          <p className="cd-up text-center text-[11px] font-medium uppercase tracking-[0.24em] text-[#113023]/55 mb-5 px-5">Laid side by side, the trail runs through all seven</p>
          <div className="cd-scroll overflow-x-auto">
            <div className="cd-up flex min-w-[1000px]" style={v({ "--d": "150ms" })}>
              {c.carousel.map((s) => (
                <img loading="lazy" decoding="async" key={s.src} src={s.src} alt="" className="block flex-1 min-w-0 h-auto" />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================ CLOSE ============================ */}
      <section data-bg="forest" className="relative min-h-[85svh] flex items-end overflow-hidden text-white">
        <img loading="lazy" decoding="async" src={c.photos.waterfall} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(17,48,35,.1) 20%, rgba(17,48,35,.7) 60%, #113023)" }} />
        <Reveal className={`${wrap} relative w-full pb-16 md:pb-20`}>
          <h2 className="no-reveal cd-up font-light text-[clamp(2.4rem,6vw,5.2rem)] leading-[1] tracking-[-0.04em]">
            Go further.
            <br />
            <em className="f-bodoni italic font-normal tracking-[-0.02em]" style={{ color: MARIGOLD }}>
              Come back with more.
            </em>
          </h2>
          <div className="cd-up mt-12 pt-8 border-t border-white/20 flex flex-wrap items-center justify-between gap-6" style={v({ "--d": "200ms" })}>
            <img loading="lazy" decoding="async" src={c.logo.reversed} alt="Meghalaya, Where Adventure grows" className="h-[44px] w-auto mix-blend-screen" style={{ filter: "contrast(1.35)" }} />
            <p className="text-[12px] leading-[1.7] text-white/60 max-w-[420px]">Brand identity, guidelines and campaign designed by Disha Balar. Photography in the campaign is from Unsplash.</p>
            <Link href="/#work" className="rounded-full border border-white/30 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] hover:bg-white hover:text-[#113023] transition-colors">
              ← Back to works
            </Link>
          </div>
        </Reveal>
      </section>

      <Lightbox state={lightbox} onClose={close} onMove={move} />
    </div>
  );
}
