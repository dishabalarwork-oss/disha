"use client";

import { useCallback, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import Lightbox, { type LightboxItem, type LightboxState } from "@/components/Lightbox";
import Reveal from "@/components/Reveal";
import { dishoom as d } from "@/content/dishoom";

// ============================================================================
// DISHOOM, FROM PAGE TO PLATE: case study for the website. The page follows
// the reader's path through the site (open, walk, sit, order, cook, take home)
// and wears the site's own colours and type. Text lives in src/content/dishoom.ts.
// ============================================================================

const WOOD = "#2A1D15";
const TERRA = "#BD5D33";
const PAGE = "#F8F0E5";
const POSTCARD = "#ECE0CA";

const wrap = "max-w-[1180px] mx-auto px-5 md:px-10";
const h2 = "f-corm font-normal text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.05] tracking-[-0.01em]";
const body = "text-[13.5px] leading-[1.75]";
const v = (o: Record<string, string>) => o as CSSProperties;

function Eyebrow({ n, children, light = false }: { n?: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.24em] ${light ? "text-white/55" : "text-[#2A1D15]/55"}`}>
      {n && <span style={{ color: TERRA }}>{n}</span>}
      <span className="h-px w-5" style={{ background: TERRA }} />
      {children}
    </p>
  );
}

/** The small "tap here" link to the live website */
function SiteLink({ light = false, label = "Visit the live site" }: { light?: boolean; label?: string }) {
  return (
    <a
      href={d.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 text-[12.5px] border-b pb-0.5 transition-colors ${
        light ? "border-white/30 text-white/85 hover:border-white" : "border-[#2A1D15]/25 hover:border-[#BD5D33] hover:text-[#BD5D33]"
      }`}
    >
      {label}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
    </a>
  );
}

// ---------------------------------------------------------------- mockups ---

function Laptop({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div className="rounded-[clamp(10px,1.6vw,20px)] bg-[#161412] p-[1.3%] pb-[1.8%] shadow-[0_40px_80px_-30px_rgba(42,29,21,0.55)] ring-1 ring-black/50">
        <span className="absolute left-1/2 top-[0.55%] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-white/15" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-black">{children}</div>
      </div>
      <div className="relative mx-[-7%] h-[clamp(9px,1.3vw,16px)] rounded-b-[clamp(8px,1.2vw,16px)] bg-gradient-to-b from-[#e3dfda] to-[#a8a29b] shadow-[0_18px_30px_-12px_rgba(42,29,21,0.45)]">
        <span className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#bdb7b0]" />
      </div>
    </div>
  );
}

function Phone({ src, alt, className = "", style }: { src: string; alt: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`rounded-[clamp(22px,3.2vw,40px)] bg-[#141210] p-[clamp(4px,0.6vw,8px)] shadow-[0_30px_60px_-20px_rgba(42,29,21,0.6)] ring-1 ring-black/60 ${className}`} style={style}>
      <div className="relative aspect-[375/812] overflow-hidden rounded-[clamp(18px,2.7vw,34px)] bg-[#F6EFE6]">
        <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-x-0 bottom-0 top-[5.5%] h-[94.5%] w-full object-cover object-top" />
        <span className="absolute left-1/2 top-[1.3%] h-[2.9%] w-[28%] -translate-x-1/2 rounded-full bg-[#141210]" />
      </div>
    </div>
  );
}

/** A browser window around a screen; click to enlarge */
function Browser({ src, alt, onOpen, dark = false, className = "" }: { src: string; alt: string; onOpen?: () => void; dark?: boolean; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-xl shadow-[0_30px_60px_-28px_rgba(42,29,21,0.5)] ring-1 ${dark ? "ring-white/10 bg-[#3a2b22]" : "ring-[#2A1D15]/10 bg-[#efe6d8]"} ${className}`}>
      <div className="flex items-center gap-1.5 px-3 py-2">
        {["#ec6a5e", "#f4bf4f", "#61c554"].map((c) => (
          <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
        ))}
        <span className={`ml-3 hidden sm:block truncate rounded-full px-3 py-0.5 text-[9.5px] ${dark ? "bg-white/10 text-white/55" : "bg-white/70 text-[#2A1D15]/50"}`}>{d.urlLabel}</span>
      </div>
      <button type="button" onClick={onOpen} className="block w-full cursor-zoom-in" aria-label={`Enlarge: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" className="block w-full h-auto" />
      </button>
    </figure>
  );
}

/** One stop of the reader's path: short text on one side, the screens on the other */
function Chapter({ n, verb, rest, text, children, flip = false, light = false }: { n: string; verb: string; rest: string; text: string; children: ReactNode; flip?: boolean; light?: boolean }) {
  return (
    <Reveal className={`${wrap} grid md:grid-cols-12 gap-8 md:gap-12 items-center`}>
      <div className={`cd-up md:col-span-4 ${flip ? "md:order-2 md:col-start-9" : ""}`}>
        <Eyebrow n={n} light={light}>
          Chapter
        </Eyebrow>
        <h2 className={`no-reveal mt-4 ${h2}`}>
          {verb} <em style={{ color: light ? "#E39A72" : TERRA }}>{rest}</em>
        </h2>
        <p className={`mt-4 max-w-[340px] ${body} ${light ? "text-white/65" : "text-[#2A1D15]/70"}`}>{text}</p>
      </div>
      <div className={`cd-up md:col-span-8 ${flip ? "md:order-1 md:col-start-1" : ""}`} style={v({ "--d": "150ms" })}>
        {children}
      </div>
    </Reveal>
  );
}

// ------------------------------------------------------------------- page ---

export default function DishoomShowcase() {
  const [hour, setHour] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const open = useCallback((images: LightboxItem[], index = 0) => setLightbox({ images, index }), []);
  const close = useCallback(() => setLightbox(null), []);
  const move = useCallback((n: number) => setLightbox((s) => (s ? { ...s, index: (s.index + n + s.images.length) % s.images.length } : s)), []);
  const s = d.screens;
  const one = (src: string, label: string) => () => open([{ src, label }]);

  return (
    <main className="no-reveal no-gsap f-dm text-[#2A1D15]" style={{ background: PAGE }}>
      {/* ============================ HERO ============================ */}
      <section data-bg="dish-page" style={{ background: PAGE }} className="overflow-hidden">
        <Reveal className={`${wrap} pt-32 md:pt-36 pb-16 md:pb-24`} threshold={0}>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <p className="cd-up text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#2A1D15]/55">
                Editorial & Publication Design · Website · {d.year}
              </p>
              <h1 className="no-reveal cd-up mt-5 f-corm font-normal leading-[0.98] tracking-[-0.015em] text-[clamp(2.6rem,5.4vw,4.8rem)]" style={v({ "--d": "120ms" })}>
                {d.title},<br />
                <em style={{ color: TERRA }}>{d.subtitle}</em>
              </h1>
            </div>
            <div className="md:col-span-5 cd-up" style={v({ "--d": "260ms" })}>
              <p className={`${body} text-[#2A1D15]/75 max-w-[400px]`}>{d.intro}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <SiteLink />
                <span className="text-[11.5px] text-[#2A1D15]/50">With {d.partner}</span>
              </div>
            </div>
          </div>

          <div className="cd-up relative mt-14 md:mt-20 mx-auto max-w-[980px] pr-[9%] md:pr-[12%]" style={v({ "--d": "380ms" })}>
            <Laptop>
              <img src={s.home} alt="The website's opening page: a postcard from Bombay" className="absolute inset-0 h-full w-full object-cover object-top" />
            </Laptop>
            <Phone src={s.phonePostcard} alt="The postcard on a phone" className="absolute right-0 bottom-[-6%] w-[22%] md:w-[19%]" />
          </div>
        </Reveal>
      </section>

      {/* ============================ THE IDEA ============================ */}
      <section data-bg="dish-postcard" style={{ background: POSTCARD }} className="py-20 md:py-28">
        <Reveal className={`${wrap} grid md:grid-cols-12 gap-10 md:gap-12`}>
          <div className="md:col-span-5 cd-up">
            <Eyebrow>The idea</Eyebrow>
            <h2 className={`no-reveal mt-4 ${h2}`}>
              A beautiful book is <em style={{ color: TERRA }}>hard to cook from.</em>
            </h2>
            <p className={`mt-4 max-w-[380px] ${body} text-[#2A1D15]/70`}>
              We studied the printed book and found five places where print falls short. Each one became a brief for the website.
            </p>
          </div>
          <ol className="md:col-span-7 cd-up border-t border-[#2A1D15]/15" style={v({ "--d": "150ms" })}>
            {d.gaps.map((g, i) => (
              <li key={g.gap} className="grid grid-cols-[28px_1fr] sm:grid-cols-[28px_1fr_1fr] gap-x-4 gap-y-1 py-3.5 border-b border-[#2A1D15]/15">
                <span className="f-corm italic text-[15px]" style={{ color: TERRA }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[12.5px] text-[#2A1D15]/55 line-through decoration-[#2A1D15]/25">{g.gap}</span>
                <span className="col-start-2 sm:col-start-3 text-[12.5px]">{g.built}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* the reader's path */}
        <Reveal className={`${wrap} mt-16 md:mt-24`}>
          <p className="cd-up text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#2A1D15]/55">The reader&rsquo;s path, from 7 am to midnight</p>
          <ol className="relative mt-6 grid grid-cols-3 md:grid-cols-6 gap-y-8">
            <span className="cd-draw absolute left-[7px] right-[calc(16.667%-8px)] top-[7px] hidden md:block border-t border-dashed" style={{ borderColor: TERRA }} />
            {d.path.map((p, i) => (
              <li key={p.verb} className="cd-up relative" style={v({ "--d": `${200 + i * 90}ms` })}>
                <span className="relative block h-[15px] w-[15px] rounded-full border-2 bg-[#ECE0CA]" style={{ borderColor: TERRA }} />
                <p className="mt-3 f-corm text-[22px] leading-none">{p.verb}</p>
                <p className="mt-1 text-[11.5px] text-[#2A1D15]/60">{p.rest}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ============================ 01 WALK ============================ */}
      <section data-bg="dish-page" style={{ background: PAGE }} className="py-20 md:py-28">
        <Chapter n="01" verb="Walk" rest="the day." text="Each chapter of the book is an hour in a real place. Scroll or tap an hour, and the time, light, place and menu change with it.">
          <Laptop>
            {d.hours.map((h, i) => (
              <img
                key={h.time}
                src={h.src}
                alt={`${h.time}, ${h.place}`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700"
                style={{ opacity: hour === i ? 1 : 0 }}
              />
            ))}
          </Laptop>
          <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose an hour">
            {d.hours.map((h, i) => (
              <button
                key={h.time}
                type="button"
                role="tab"
                aria-selected={hour === i}
                onClick={() => setHour(i)}
                className={`rounded-full px-3.5 py-1.5 text-[11.5px] transition-colors ${hour === i ? "text-white" : "bg-[#2A1D15]/[0.06] hover:bg-[#2A1D15]/10"}`}
                style={hour === i ? { background: i === 2 ? "#1d2a44" : TERRA } : undefined}
              >
                {h.time} <span className="opacity-70">· {h.place}</span>
              </button>
            ))}
          </div>
        </Chapter>
      </section>

      {/* ============================ 02 CAFÉ ============================ */}
      <section data-bg="dish-wood" style={{ background: WOOD }} className="py-20 md:py-28 text-[#F8F0E5]">
        <Chapter n="02" verb="Sit" rest="in the café." text="A 3D Irani café, drawn from the book's opening essay. Walk in with the arrow keys, then take a seat at Table 4 or the bar." flip light>
          <Browser dark src={s.cafe} alt="The 3D Irani café, with Captain Sorabji at the bar" onOpen={one(s.cafe, "The 3D Irani café")} />
        </Chapter>
      </section>

      {/* ============================ 03 ORDER ============================ */}
      <section data-bg="dish-page" style={{ background: PAGE }} className="py-20 md:py-28">
        <Chapter n="03" verb="Order" rest="from the Captain." text="Call Captain Sorabji and choose from 51 dishes. Each one arrives at your table with its story, told by the cook, the waiter and the customer.">
          <div className="grid grid-cols-[1.4fr_1fr] gap-3 md:gap-4 items-start">
            <Browser src={s.menu} alt="The table menu" onOpen={() => open([{ src: s.menu, label: "The table menu" }, { src: s.captain, label: "Captain Sorabji's window" }, { src: s.table, label: "Served at Table 4" }], 0)} />
            <Browser src={s.captain} alt="Captain Sorabji's window" onOpen={() => open([{ src: s.menu, label: "The table menu" }, { src: s.captain, label: "Captain Sorabji's window" }, { src: s.table, label: "Served at Table 4" }], 1)} className="mt-10" />
          </div>
        </Chapter>
      </section>

      {/* ============================ 04 COOK ============================ */}
      <section data-bg="dish-postcard" style={{ background: POSTCARD }} className="py-20 md:py-28">
        <Chapter n="04" verb="Cook" rest="step by step." text="Tick off ingredients, change the servings, start the timer. The book's weakest moment, a wet-handed cook and a heavy hardback, becomes the site's strongest." flip>
          <div className="relative pb-[12%]">
            <Laptop>
              <img src={s.cook} alt="Cook mode: gather everything" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
            </Laptop>
            <Browser src={s.cookStep} alt="Cook mode: one step at a time" onOpen={one(s.cookStep, "Cook mode, one step at a time")} className="absolute -left-[4%] bottom-0 w-[44%]" />
          </div>
        </Chapter>
      </section>

      {/* ============================ 05 TIFFIN + 3D ============================ */}
      <section data-bg="dish-page" style={{ background: PAGE }} className="py-20 md:py-28">
        <Chapter n="05" verb="Take home" rest="your tiffin." text="Like the dabbawala's lunchbox, My Tiffin carries your saved dishes home as one shopping list, sorted by shop section, ready to copy or print.">
          <Browser src={s.tiffin} alt="My Tiffin shopping list" onOpen={one(s.tiffin, "My Tiffin")} />
        </Chapter>

        <Reveal className={`${wrap} mt-20 md:mt-28 grid md:grid-cols-12 gap-8 md:gap-12 items-center`}>
          <div className="cd-up md:col-span-4 md:order-2 md:col-start-9">
            <Eyebrow>And the AR idea?</Eyebrow>
            <p className={`mt-4 max-w-[340px] ${body} text-[#2A1D15]/70`}>
              Our first plan was an AR layer over the printed book. What works now is a 3D dish viewer: masala chai, bacon naan roll and black daal, turned with a drag. Placing them on a real table through the camera is designed, not yet built.
            </p>
          </div>
          <div className="cd-up md:col-span-8 md:order-1 md:col-start-1" style={v({ "--d": "150ms" })}>
            <Browser src={s.ar} alt="The 3D dish viewer" onOpen={one(s.ar, "3D dish viewer")} />
          </div>
        </Reveal>
      </section>

      {/* ============================ ON THE PHONE ============================ */}
      <section data-bg="dish-postcard" style={{ background: POSTCARD }} className="py-20 md:py-28 overflow-hidden">
        <Reveal className={`${wrap} text-center`}>
          <div className="cd-up">
            <Eyebrow>On the counter</Eyebrow>
          </div>
          <h2 className={`no-reveal cd-up mt-4 ${h2}`}>
            Made for a phone <em style={{ color: TERRA }}>propped by the stove.</em>
          </h2>
          <p className={`cd-up mt-3 ${body} text-[#2A1D15]/65`}>Opens from a link. No app to install.</p>
          <div className="mt-12 md:mt-16 flex justify-center items-end gap-[3%]">
            {[
              { src: s.phonePostcard, alt: "The postcard on a phone", tilt: "-rotate-[4deg] translate-y-4" },
              { src: s.phoneRoute, alt: "The route through the day on a phone", tilt: "" },
              { src: s.phoneStop, alt: "The 7 am stop at Malabar Hill on a phone", tilt: "rotate-[4deg] translate-y-4" },
            ].map((p, i) => (
              <div key={p.src} className="cd-up w-[30%] max-w-[230px]" style={v({ "--d": `${150 + i * 110}ms` })}>
                <Phone src={p.src} alt={p.alt} className={p.tilt} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ============================ DESIGN LANGUAGE ============================ */}
      <section data-bg="dish-page" style={{ background: PAGE }} className="py-20 md:py-28">
        <Reveal className={`${wrap} grid md:grid-cols-12 gap-10 md:gap-12 items-start`}>
          <div className="md:col-span-5 cd-up">
            <Eyebrow>Design language</Eyebrow>
            <h2 className={`no-reveal mt-4 ${h2}`}>
              Borrowed from <em style={{ color: TERRA }}>the city.</em>
            </h2>
            <p className={`mt-4 max-w-[360px] ${body} text-[#2A1D15]/70`}>
              Things you would hold or pass in Bombay, a stamp, a train ticket, a street sign, the morning paper, each used as a working label.
            </p>
            <ul className="mt-7 grid grid-cols-3 gap-2.5 max-w-[360px]">
              {d.palette.map((c) => (
                <li key={c.hex}>
                  <span className="block h-10 rounded-md ring-1 ring-black/10" style={{ background: c.hex }} />
                  <p className="mt-1.5 text-[11px] leading-tight">{c.name}</p>
                  <p className="text-[10px] text-[#2A1D15]/45">{c.hex}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-7 cd-up" style={v({ "--d": "150ms" })}>
            <div className="grid grid-cols-3 gap-3">
              {d.artefacts.map((a) => (
                <figure key={a.label}>
                  <div className="aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-[#2A1D15]/10 bg-white">
                    <img src={a.src} alt={a.label} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </div>
                  <figcaption className="mt-1.5 text-[11px] text-[#2A1D15]/55">{a.label}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#2A1D15]/12 pt-6">
              <p>
                <span className="block f-corm text-[34px] leading-none">Aa</span>
                <span className="mt-2 block text-[11px] text-[#2A1D15]/55">Cormorant Garamond · headings</span>
              </p>
              <p>
                <span className="block text-[30px] font-light leading-none">Aa</span>
                <span className="mt-2 block text-[11px] text-[#2A1D15]/55">DM Sans · reading</span>
              </p>
              <p>
                <span className="block f-hand text-[22px] leading-[1.5]" style={{ color: "#2a2550" }}>
                  Aa
                </span>
                <span className="mt-2 block text-[11px] text-[#2A1D15]/55">Homemade Apple · postcard</span>
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================ OUTCOME ============================ */}
      <section data-bg="dish-postcard" style={{ background: POSTCARD }} className="py-20 md:py-24">
        <Reveal className={`${wrap} grid md:grid-cols-12 gap-10 md:gap-12`}>
          <div className="md:col-span-4 cd-up">
            <Eyebrow>Outcome</Eyebrow>
            <h2 className={`no-reveal mt-4 ${h2}`}>
              Tested, <em style={{ color: TERRA }}>honestly.</em>
            </h2>
            <p className={`mt-4 max-w-[320px] ${body} text-[#2A1D15]/70`}>
              We walked through eight tasks on a laptop and a phone, and measured the site against the five gaps we started with.
            </p>
            <p className="mt-6 text-[11px] text-[#2A1D15]/50">Built with {d.stack.join(", ")}</p>
          </div>
          <ul className="md:col-span-8 cd-up border-t border-[#2A1D15]/15" style={v({ "--d": "150ms" })}>
            {d.outcome.map((o) => (
              <li key={o.goal} className="grid grid-cols-[1fr_auto] sm:grid-cols-[150px_1fr_auto] items-baseline gap-x-5 gap-y-1 py-3.5 border-b border-[#2A1D15]/15">
                <span className="f-corm text-[20px] leading-none">{o.goal}</span>
                <span className="order-3 sm:order-none col-span-2 sm:col-span-1 text-[12.5px] text-[#2A1D15]/65">{o.note}</span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em]"
                  style={o.result === "Met" ? { background: "#477E85", color: "#fff" } : { border: `1px solid ${TERRA}`, color: TERRA }}
                >
                  {o.result === "Met" ? "Met" : "Partly met"}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ============================ CLOSE ============================ */}
      <section data-bg="dish-wood" style={{ background: WOOD }} className="py-24 md:py-32 text-[#F8F0E5]">
        <Reveal className={`${wrap} text-center`}>
          <p className="cd-up f-hand text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.6] text-[#ECE0CA]">From Bombay, with love.</p>
          <div className="cd-up mt-7" style={v({ "--d": "150ms" })}>
            <SiteLink light label="Open the letter" />
          </div>
          <p className="cd-up mx-auto mt-14 max-w-[520px] text-[11px] leading-[1.8] text-white/45" style={v({ "--d": "250ms" })}>
            Designed and built with {d.partner}. A student project based on Dishoom: From Bombay with Love (Thakrar, Thakrar and Nasir, 2019), not affiliated with Dishoom. Recipes written in our own words. City photographs by {d.photoCredits}.
          </p>
          <div className="cd-up mt-10 flex items-center justify-center gap-8 text-[12px]" style={v({ "--d": "320ms" })}>
            <Link href="/#work" className="text-white/60 hover:text-white">
              ← All works
            </Link>
            <Link href="/works/book" className="text-white/85 hover:text-white border-b border-white/30 pb-0.5">
              Next: The Weirwood →
            </Link>
          </div>
        </Reveal>
      </section>

      <Lightbox state={lightbox} onClose={close} onMove={move} />
    </main>
  );
}
