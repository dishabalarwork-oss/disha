"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import Lightbox, { type LightboxItem, type LightboxState } from "@/components/Lightbox";
import { socialAccounts, type SocialAccount, type ClientAccount } from "@/content/social";

// ============================================================================
// SOCIAL MEDIA — one long scrolling page. Each account from
// src/content/social.ts becomes a chapter:
//   1. title + concept
//   2. "post strip": posts slide through a phone, pausing inside it
//   3. numbers
//   4. "feed board": a phone scrolling the Instagram grid + top reels + all reels
// Add an account in social.ts and it appears here automatically.
// ============================================================================

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** Width of an element, kept up to date */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

// ---------------------------------------------------------------------------
// Phone frame + Instagram chrome
// ---------------------------------------------------------------------------

function Phone({ width, children, className = "", style }: { width: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={`rounded-[2.4rem] bg-[#121212] p-[9px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] ring-[3px] ring-[#4a4148] ${className}`}
      style={{ width, ...style }}
    >
      <div className="relative rounded-[1.9rem] overflow-hidden bg-black text-white">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[30%] h-[18px] rounded-full bg-black z-20" />
        {children}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="h-[30px] px-5 flex items-center justify-between text-[10px] font-semibold">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="w-3.5 h-2 rounded-[2px] border border-white/80" />
      </span>
    </div>
  );
}

function IgIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const icons = {
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  comment: "M20 12a8 8 0 1 1-3.2-6.4A8 8 0 0 1 20 12zm0 0v8l-3-2",
  send: "M21 3 3 10l7 3 3 7 8-17zM10 13l11-10",
  save: "M6 3h12v18l-6-4-6 4z",
};

function Avatar({ account, size }: { account: SocialAccount; size: number }) {
  return (
    <span
      className="shrink-0 rounded-full flex items-center justify-center font-display text-ivory"
      style={{ width: size, height: size, background: account.theme.accent, fontSize: size * 0.5 }}
    >
      {account.brand[0]}
    </span>
  );
}

// ---------------------------------------------------------------------------
// 1. Post strip: posts slide left and pause inside the phone
// ---------------------------------------------------------------------------

const MOVE_MS = 900;
const PAUSE_MS = 300;

function PostStrip({ account, posts, onOpen }: { account: SocialAccount; posts: LightboxItem[]; onOpen: (i: number) => void }) {
  const [boxRef, width] = useWidth<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const n = posts.length;
  const [idx, setIdx] = useState(n);
  const [animate, setAnimate] = useState(true);
  const paused = useRef(false);

  // advance every MOVE + PAUSE
  useEffect(() => {
    if (reduced || n < 2) return;
    const t = setInterval(() => {
      if (paused.current || document.hidden) return;
      setAnimate(true);
      setIdx((i) => i + 1);
    }, MOVE_MS + PAUSE_MS);
    return () => clearInterval(t);
  }, [reduced, n]);

  // wrap around invisibly once we've moved a full set
  useEffect(() => {
    if (idx < 2 * n) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIdx((i) => i - n);
    }, MOVE_MS + 50);
    return () => clearTimeout(t);
  }, [idx, n]);

  const isMd = width >= 768;
  const cw = isMd ? 168 : 124; // card width
  const ch = Math.round(cw * 1.25); // 4:5
  const gap = isMd ? 20 : 12;
  const step = cw + gap;
  const phoneW = isMd ? 228 : 200;
  const screenW = phoneW - 18;
  const postH = Math.round(screenW * 1.25);
  const phoneTop = isMd ? 24 : 16;
  const headerH = 30 + 44; // status bar + IG header
  const postCenterY = phoneTop + 9 + headerH + postH / 2;
  const rowTop = postCenterY - ch / 2;
  const phoneCenterX = isMd ? Math.min(width - phoneW / 2 - width * 0.08, width * 0.72) : width / 2;
  const trackX = phoneCenterX - (idx * step + cw / 2);
  const phoneH = 18 + headerH + postH + 78;
  const boxH = phoneTop + phoneH + (isMd ? 32 : 20);

  const transition = animate ? `transform ${MOVE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)` : "none";
  const looped = [...posts, ...posts, ...posts];
  const current = ((idx % n) + n) % n;

  return (
    <div
      ref={boxRef}
      className="relative"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="relative overflow-hidden" style={{ height: width ? boxH : 520 }}>
        {/* the moving row */}
        <div className="absolute left-0 flex" style={{ top: rowTop, gap, transform: `translateX(${trackX}px)`, transition }}>
          {looped.map((p, i) => (
            <button
              key={i}
              onClick={() => onOpen(i % n)}
              className="no-reveal shrink-0 overflow-hidden bg-ink/5 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.5)]"
              style={{ width: cw, height: ch }}
              tabIndex={i >= n && i < 2 * n ? 0 : -1}
              aria-label={`Enlarge ${p.label}`}
            >
              <img src={p.src} alt="" className="w-full h-full object-cover" draggable={false} />
            </button>
          ))}
        </div>

        {/* the phone */}
        {width > 0 && (
          <Phone width={phoneW} className="absolute z-10" style={{ top: phoneTop, left: phoneCenterX - phoneW / 2 }}>
            <StatusBar />
            <div className="h-[44px] px-3 flex items-center gap-2 border-b border-white/10">
              <Avatar account={account} size={24} />
              <span className="text-[11px] font-semibold flex-1 truncate">{(account.handle ?? "").replace("@", "")}</span>
              <span className="text-[13px] leading-none">···</span>
            </div>
            <div className="no-reveal relative overflow-hidden" style={{ height: postH }}>
              <div className="flex h-full" style={{ transform: `translateX(${-idx * screenW}px)`, transition }}>
                {looped.map((p, i) => (
                  <img key={i} src={p.src} alt={i === idx ? p.label : ""} className="shrink-0 h-full object-cover" style={{ width: screenW }} draggable={false} />
                ))}
              </div>
            </div>
            <div className="px-3 pt-2.5 pb-4">
              <div className="flex items-center gap-3">
                <IgIcon d={icons.heart} />
                <IgIcon d={icons.comment} />
                <IgIcon d={icons.send} />
                <span className="flex-1 flex justify-center gap-1">
                  {posts.map((_, i) => (
                    <span key={i} className={`w-1 h-1 rounded-full ${i === current ? "bg-sky-400" : "bg-white/35"}`} />
                  ))}
                </span>
                <IgIcon d={icons.save} />
              </div>
              <p className="mt-2 text-[10px] text-white/80 truncate">
                <span className="font-semibold text-white">{(account.handle ?? "").replace("@", "")}</span> {posts[current]?.label}
              </p>
            </div>
          </Phone>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Feed phone: a profile page that scrolls slowly on its own
// ---------------------------------------------------------------------------

function FeedPhone({ account, width }: { account: SocialAccount; width: number }) {
  const screenH = Math.round(width * 1.95);
  return (
    <Phone width={width}>
      <div className="relative overflow-hidden" style={{ height: screenH }}>
        <div className="feed-scroll no-reveal" style={{ "--screen-h": `${screenH}px` } as CSSProperties}>
          <StatusBar />
          <div className="px-3 pt-1 pb-2 flex items-center gap-2">
            <span className="text-[13px]">‹</span>
            <span className="text-[12px] font-bold flex-1">{(account.handle ?? "").replace("@", "")}</span>
          </div>
          <div className="px-3 flex items-center gap-3">
            <Avatar account={account} size={44} />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold truncate">{account.brand}</p>
              <p className="text-[9px] text-white/60">matcha bar</p>
            </div>
          </div>
          <p className="px-3 mt-2 text-[9px] text-white/70 leading-snug line-clamp-2">{account.about}</p>
          <div className="mt-3 flex border-b border-white/15 text-white/60">
            <span className="flex-1 py-1.5 text-center text-[9px]">▦</span>
            <span className="flex-1 py-1.5 text-center text-[9px] text-white border-b border-white">▶</span>
            <span className="flex-1 py-1.5 text-center text-[9px]">◎</span>
          </div>
          <div className="grid grid-cols-3 gap-px">
            {account.reels.map((r) => (
              <div key={r.src} className="relative aspect-[9/14] bg-white/5">
                <img src={r.src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Phone>
  );
}

// ---------------------------------------------------------------------------
// Small pieces
// ---------------------------------------------------------------------------

function BoardLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h4 className={`no-reveal font-body text-[16px] md:text-[18px] leading-[1] tracking-tight text-ink/85 ${className}`}>{children}</h4>;
}

// ---------------------------------------------------------------------------
// Agency / project-manager panel: accounts, process, calendar
// ---------------------------------------------------------------------------

function ClientPhone({ client, width }: { client: ClientAccount; width: number }) {
  return (
    <a href={client.url} target="_blank" rel="noopener noreferrer" className="group block shrink-0 snap-start" style={{ width }}>
      <Phone width={width} className="transition-transform duration-500 group-hover:-translate-y-1.5 !rounded-[1.7rem] !p-[6px] !ring-2">
        <div className="pt-6 pb-1.5 px-2.5 text-[8px] font-semibold truncate">{client.handle.replace("@", "")}</div>
        <div className="no-reveal">
          <img src={client.grid} alt={`${client.name} Instagram grid`} className="w-full block" loading="lazy" />
        </div>
      </Phone>
      <p className="mt-3 font-display text-[16px] leading-tight text-ink group-hover:text-(--acc) transition-colors">{client.name}</p>
      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/50">{client.category}</p>
    </a>
  );
}

function ManagerPanel({ account, openImages }: { account: SocialAccount; openImages: (images: LightboxItem[], i: number) => void }) {
  const [calIdx, setCalIdx] = useState(0);
  const clients = account.clients ?? [];
  const process = account.process ?? [];
  const calendars = account.calendars ?? [];
  const cal = calendars[calIdx];

  return (
    <div className="rounded-[20px] bg-[#F3F0EA] ring-1 ring-ink/[0.06] overflow-hidden">
      {/* Accounts */}
      <section className="px-5 md:px-10 pt-8 md:pt-10 pb-8">
        <div className="grid md:grid-cols-12 gap-4 md:gap-8 mb-7">
          <h3 className="md:col-span-5 font-body font-semibold text-[clamp(1.4rem,2.2vw,1.9rem)] leading-none tracking-tight text-(--deep)">
            {account.workTitle ?? "Social Media"}
          </h3>
          <p className="md:col-span-7 font-body font-medium text-[15px] md:text-[16px] leading-snug text-(--acc)">{account.summary}</p>
        </div>
        <div className="-mx-5 md:mx-0 px-5 md:px-0 flex md:grid md:grid-cols-5 md:justify-items-center gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2" data-lenis-prevent>
          {clients.map((c) => (
            <ClientPhone key={c.handle} client={c} width={148} />
          ))}
        </div>
      </section>

      {/* Process */}
      {process.length > 0 && (
        <section className="border-t border-ink/[0.07] px-5 md:px-10 py-8 md:py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
            <BoardLabel>how a post got made</BoardLabel>
            {account.processNote && (
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-3 py-1.5 rounded-full bg-(--deep) text-ivory">{account.processNote}</span>
            )}
          </div>
          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-none lg:grid-flow-col lg:auto-cols-fr lg:gap-3 lg:before:absolute lg:before:inset-x-0 lg:before:top-[13px] lg:before:h-px lg:before:bg-ink/15">
            {process.map((step, i) => (
              <li key={step.title} className="relative flex lg:block gap-3">
                <span className="relative z-10 shrink-0 w-[27px] h-[27px] rounded-full bg-[#F3F0EA] ring-1 ring-(--acc) text-(--acc) font-mono text-[10px] flex items-center justify-center">
                  {i + 1}
                </span>
                <div className="lg:mt-3">
                  <p className="font-body font-semibold text-[14px] text-ink">{step.title}</p>
                  <p className="mt-1 font-body text-[12px] leading-snug text-ink/65 lg:pr-2">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Calendar */}
      {cal && (
        <section className="border-t border-ink/[0.07] px-5 md:px-10 py-8 md:py-10 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-4">
            <BoardLabel>
              content
              <br />
              calendar
            </BoardLabel>
            <p className="mt-3 font-body text-[13px] leading-relaxed text-ink/70 max-w-sm">
              Each brand had its own Airtable: a row for every day, with the format, the idea and the caption, plus a client view for approvals.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {calendars.map((c, i) => (
                <button
                  key={c.src}
                  onClick={() => setCalIdx(i)}
                  className={`font-mono text-[10px] uppercase tracking-[0.1em] px-3 py-1.5 rounded-full border transition-colors ${
                    i === calIdx ? "bg-(--deep) text-ivory border-(--deep)" : "border-ink/20 text-ink/70 hover:border-ink/40"
                  }`}
                >
                  {c.label}
                  {calendars.filter((x) => x.label === c.label).length > 1 ? ` ${calendars.filter((x, j) => x.label === c.label && j <= i).length}` : ""}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => openImages(calendars.map((c) => ({ src: c.src, label: `${c.label} content calendar` })), calIdx)}
            className="no-reveal lg:col-span-8 block w-full text-left rounded-xl overflow-hidden bg-white ring-1 ring-ink/10 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]"
            aria-label={`Enlarge ${cal.label} content calendar`}
          >
            <div className="h-7 flex items-center gap-1.5 px-3 bg-ink/[0.04] border-b border-ink/10">
              <span className="w-2 h-2 rounded-full bg-[#F2665A]" />
              <span className="w-2 h-2 rounded-full bg-[#F6BE4F]" />
              <span className="w-2 h-2 rounded-full bg-[#5FC454]" />
              <span className="ml-3 font-mono text-[9px] text-ink/45 truncate">airtable · {cal.label}</span>
            </div>
            <img src={cal.src} alt={`${cal.label} content calendar in Airtable`} className="w-full block" />
          </button>
        </section>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// One account chapter
// ---------------------------------------------------------------------------

function AccountChapter({ account, number, openImages }: { account: SocialAccount; number: number; openImages: (images: LightboxItem[], i: number) => void }) {
  const [boardRef, boardW] = useWidth<HTMLDivElement>();
  const reels = account.reels;
  const covers = reels.slice(0, 6);
  const coverItems = covers.map((r) => ({ src: r.src, label: r.title }));

  const posts: LightboxItem[] = [
    ...(account.carousel?.slides.map((src, i) => ({ src, label: `${account.carousel!.title}, slide ${i + 1}` })) ?? []),
    ...(account.extras?.images.map((src, i) => ({ src, label: `${account.extras!.title}, page ${i + 1}` })) ?? []),
  ];

  const vars = { "--acc": account.theme.accent, "--deep": account.theme.deep, "--soft": account.theme.soft } as CSSProperties;

  return (
    <article id={account.id} className="scroll-mt-24" style={vars}>
      {/* Top rule: number, handle, role */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink/15 pt-3 mb-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">
        <span>
          {String(number).padStart(2, "0")} —{" "}
          {account.handle && account.url ? (
            <a href={account.url} target="_blank" rel="noopener noreferrer" className="text-(--acc) hover:underline normal-case tracking-normal text-[11px]">
              {account.handle} ↗
            </a>
          ) : (
            <span className="text-(--acc)">{account.clients ? `${account.clients.length} accounts` : account.brand}</span>
          )}
        </span>
        <span>
          {account.role} · {account.period}
        </span>
      </div>

      {/* Name + concept */}
      <header className="grid md:grid-cols-12 gap-4 md:gap-8 mb-6 md:mb-8">
        <h2 className="md:col-span-5 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[0.95] tracking-tight text-(--deep)">{account.brand}</h2>
        <div className="md:col-span-7">
          <p className="font-body text-[14px] leading-relaxed text-ink/75 max-w-[60ch]">{account.concept}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {account.whatIDid.map((w) => (
              <li key={w} className="font-body text-[11px] px-2.5 py-1 rounded-full bg-(--soft) text-(--deep)">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* One panel holds the work */}
      {account.clients ? (
        <ManagerPanel account={account} openImages={openImages} />
      ) : (
      <div className="rounded-[20px] bg-[#F3F0EA] ring-1 ring-ink/[0.06] overflow-hidden">
        {/* Post strip (reference 1) */}
        {posts.length > 0 && (
          <section className="relative">
            <PostStrip account={account} posts={posts} onOpen={(i) => openImages(posts, i)} />
            <div className="px-5 md:px-10 pb-8 md:-mt-[124px] relative z-0 md:max-w-[52%]">
              <h3 className="font-body font-semibold text-[clamp(1.4rem,2.2vw,1.9rem)] leading-none tracking-tight text-(--deep)">{account.workTitle ?? "Social Media"}</h3>
              <p className="mt-2 font-body font-medium text-[15px] md:text-[16px] leading-snug text-(--acc)">{account.summary}</p>
            </div>
          </section>
        )}

        {/* Feed board (reference 2) */}
        {reels.length > 0 && (
          <section ref={boardRef} className="border-t border-ink/[0.07] px-5 md:px-10 py-8 md:py-10">
            <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] items-center">
              {/* phone + label */}
              <div className="flex items-end justify-center gap-3">
                <FeedPhone account={account} width={boardW >= 1024 ? 196 : 184} />
                <BoardLabel className="hidden sm:block mb-5">
                  Instagram
                  <br />
                  feed
                </BoardLabel>
              </div>

              {/* feed covers */}
              <div className="w-full max-w-[250px] mx-auto">
                <BoardLabel className="text-center mb-3">
                  feed
                  <br />
                  covers
                </BoardLabel>
                <div className="grid grid-cols-3 gap-1.5">
                  {covers.map((r, i) => (
                    <button
                      key={r.src}
                      onClick={() => openImages(coverItems, i)}
                      className="no-reveal group aspect-[9/14] overflow-hidden rounded-[4px] bg-ink/5 shadow-[0_6px_14px_-10px_rgba(0,0,0,0.5)]"
                      aria-label={`Enlarge ${r.title}`}
                    >
                      <img src={r.src} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </button>
                  ))}
                </div>
              </div>

              {/* posts */}
              {posts.length > 0 && (
                <div className="w-full max-w-[340px] mx-auto">
                  <BoardLabel className="text-right mb-3">
                    posts &amp;
                    <br />
                    carousels
                  </BoardLabel>
                  <div className="grid grid-cols-4 gap-px bg-white rounded-[4px] overflow-hidden ring-[3px] ring-white">
                    {posts.slice(0, 8).map((p, i) => (
                      <button key={p.src} onClick={() => openImages(posts, i)} className="no-reveal aspect-[4/5] overflow-hidden bg-ink/5" aria-label={`Enlarge ${p.label}`}>
                        <img src={p.src} alt="" className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
      )}
    </article>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function SocialDashboard() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const openImages = useCallback((images: LightboxItem[], index: number) => setLightbox({ images, index }), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const moveLightbox = useCallback(
    (d: number) => setLightbox((s) => (s ? { ...s, index: (s.index + d + s.images.length) % s.images.length } : s)),
    []
  );

  return (
    <section data-bg="ivory" className="relative min-h-screen px-4 md:px-8 lg:px-[6vw] pt-24 pb-20">
      <div className="max-w-[1120px] mx-auto">
        {/* Intro + index */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-8 mb-12 md:mb-16">
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/55 mb-3">Works / Social Media</p>
            <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[0.9] tracking-tight">Social Media</h1>
            <p className="mt-3 font-body text-[14px] leading-relaxed text-ink/70 max-w-sm">
              Brands I&apos;ve designed for on Instagram: the idea behind each one, and the posts and feed I made for it.
            </p>
          </div>
          <nav className="md:col-span-7 md:pt-7" aria-label="Accounts">
            <ol className="border-t border-ink/15">
              {socialAccounts.map((a, i) => (
                <li key={a.id} className="border-b border-ink/15">
                  <a href={`#${a.id}`} className="group flex items-baseline gap-4 py-2.5 hover:text-(--acc)" style={{ "--acc": a.theme.accent } as CSSProperties}>
                    <span className="font-mono text-[10px] text-ink/45 w-5">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[20px] leading-none flex-1">{a.brand}</span>
                    <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">{a.role}</span>
                    <span className="font-mono text-[11px] text-ink/40 transition-transform group-hover:translate-y-0.5">↓</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="space-y-16 md:space-y-24">
          {socialAccounts.map((a, i) => (
            <AccountChapter key={a.id} account={a} number={i + 1} openImages={openImages} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/#work"
            className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/70 hover:text-ink px-5 py-2.5 rounded-full border border-ink/20 hover:border-ink/40 transition-colors"
          >
            ← Back to works
          </Link>
        </div>
      </div>

      <Lightbox state={lightbox} onClose={closeLightbox} onMove={moveLightbox} />
    </section>
  );
}
