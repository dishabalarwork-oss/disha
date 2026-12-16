"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { siteAssets } from "@/content/assets";
import { siteContent } from "@/content/site";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// ============================================================================
// WORK SECTION — a little computer. Its desktop has project folders, two
// files, widgets and a dock. Clicking an icon opens a window on the screen.
//
// To add a project: add an entry to `desktopIcons` and a matching case in
// `windowFor` (same id). `top` / `left` place the icon on the screen from
// tablet width up; on phones icons sit in a grid.
//
// Visitors can drag icons around (tablet width and up). To change the
// default layout: run the site locally, drag the icons where you want them,
// click "copy layout (dev only)" under the computer and paste the result
// over `desktopIcons` below.
// ============================================================================


type IconDef = {
  id: string;
  kind: "folder" | "file";
  label: string;
  color?: string; // folders
  ext?: string; // files
  top: string;
  left: string;
};

const desktopIcons: IconDef[] = [
  { id: "editorial", kind: "folder", label: "Editorial & Publication Design", color: "#DE5336", top: "15%", left: "6%" },
  { id: "campaign-design", kind: "folder", label: "Campaign Design", color: "#7FB2D3", top: "22%", left: "21%" },
  { id: "styling", kind: "folder", label: "Styling", color: "#E79AAE", top: "44%", left: "7%" },
  { id: "graphic-designing", kind: "folder", label: "Graphic Designing", color: "#EDB33F", top: "17%", left: "37%" },
  { id: "social-media", kind: "folder", label: "Social Media", color: "#9D8FC0", top: "46%", left: "36%" },
  { id: "resume", kind: "file", label: "résumé", ext: "pdf", top: "52%", left: "22%" },
  { id: "say-hi", kind: "file", label: "say_hi", ext: "txt", top: "64%", left: "8%" },
];

// ---------------------------------------------------------------------------
// Category folders (Styling, Graphic Designing, Social Media).
// To fill one: put images in public/images/<folder>/ and list their paths in
// `images`, e.g. images: ["/images/styling/look-01.jpg"]. Edit `blurb` freely.
// ---------------------------------------------------------------------------
const categories: Record<string, { title: string; blurb: string; images: string[] }> = {
  styling: {
    title: "Styling",
    blurb: "Looks, shoots and moodboards: putting together outfits, props and mood for a story.",
    images: [],
  },
  "graphic-designing": {
    title: "Graphic Designing",
    blurb: "Posters, layouts, typography and visual experiments.",
    images: [],
  },
  "social-media": {
    title: "Social Media",
    blurb: "Posts, campaigns and content calendars for brands, including work at Brand Buzzer and Daintea.",
    images: [],
  },
};

function CategoryWindow({ id }: { id: string }) {
  const c = categories[id];
  // Empty folders show three placeholder frames until images are added
  const slots: (string | null)[] = c.images.length ? c.images : [null, null, null];
  return (
    <div>
      <h3 className="no-reveal font-display text-3xl leading-none mb-2">{c.title}</h3>
      <p className="font-body text-[13px] leading-relaxed text-ink/75 mb-4">{c.blurb}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {slots.map((src, i) =>
          src ? (
            <div key={src} className="no-reveal aspect-square rounded-md overflow-hidden bg-ink/5">
              <img src={src} alt={`${c.title} ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div
              key={i}
              className="aspect-square rounded-md border border-dashed border-ink/25 bg-white/50 flex items-center justify-center font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40"
            >
              coming soon
            </div>
          )
        )}
      </div>
    </div>
  );
}

/** Editorial & Publication Design: the projects inside the folder */
const editorialProjects = [
  {
    title: "The Weirwood",
    kind: "Book · Game of Thrones",
    text: "An editorial system for a reimagined Game of Thrones publication.",
    thumb: siteAssets.wirewood.pages[0],
    href: "/works/book",
  },
  {
    title: "Dishoom, from page to plate",
    kind: "Website · Interactive publication",
    text: "A cookbook rebuilt as a website you can walk through, order from and cook with.",
    thumb: "/images/editorial/dishoom/home.jpg",
    href: "/works/dishoom",
  },
] as { title: string; kind: string; text: string; thumb?: string; href?: string }[];

function EditorialWindow() {
  return (
    <div>
      <h3 className="no-reveal font-display text-3xl leading-none mb-2">Editorial & Publication Design</h3>
      <p className="font-body text-[13px] leading-relaxed text-ink/75 mb-4">Books, publications and web layouts.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {editorialProjects.map((p) => {
          const card = (
            <>
              <div className="no-reveal aspect-[4/3] rounded-md overflow-hidden bg-ink/5 mb-2.5">
                {p.thumb ? (
                  <img src={p.thumb} alt={`${p.title} preview`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                ) : (
                  <div className="w-full h-full border border-dashed border-ink/25 rounded-md flex items-center justify-center font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">coming soon</div>
                )}
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">{p.kind}</p>
              <p className="font-display text-xl leading-tight mt-0.5">{p.title}</p>
              <p className="font-body text-[12px] leading-relaxed text-ink/65 mt-1">{p.text}</p>
            </>
          );
          return p.href ? (
            <Link key={p.title} href={p.href} className="group block">
              {card}
            </Link>
          ) : (
            <div key={p.title}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}

const folderRows = [
  { id: "editorial", name: "Editorial & Publication Design", kind: "Editorial", color: "#DE5336" },
  { id: "campaign-design", name: "Campaign Design", kind: "Campaign", color: "#7FB2D3" },
  { id: "styling", name: "Styling", kind: "Styling", color: "#E79AAE" },
  { id: "graphic-designing", name: "Graphic Designing", kind: "Graphic design", color: "#EDB33F" },
  { id: "social-media", name: "Social Media", kind: "Social", color: "#9D8FC0" },
];

const pillButton =
  "inline-flex items-center gap-2 rounded-full bg-ink text-ivory px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] hover:bg-coral transition-colors";

/** Title and contents of the window for each icon / dock app */
function windowFor(id: string, open: (id: string) => void): { title: string; body: ReactNode } | null {
  switch (id) {
    case "editorial":
      return { title: "Editorial & Publication Design", body: <EditorialWindow /> };
    case "styling":
    case "graphic-designing":
    case "social-media":
      return { title: categories[id].title, body: <CategoryWindow id={id} /> };
    case "resume":
      return {
        title: "résumé.pdf",
        body: (
          <div className="flex flex-col items-start">
            <p className="font-display text-3xl leading-tight mb-2">Disha Balar</p>
            <p className="font-body text-[13px] text-ink/75 leading-relaxed mb-4">
              Communication designer · B.Des, Atlas SkillTech University. Experience across Brand Buzzer, Daintea and Atlas.
            </p>
            <a href={siteAssets.contact.resume} target="_blank" rel="noopener noreferrer" className={pillButton}>
              View résumé <span aria-hidden>↗</span>
            </a>
          </div>
        ),
      };
    case "say-hi":
      return {
        title: "say_hi.txt",
        body: (
          <div className="flex flex-col items-start">
            <p className="font-mono text-[12px] leading-relaxed text-ink/80 mb-4 whitespace-pre-line">
              {"hi! thanks for stopping by.\nalways up for a chat about brands, design\nor a project you have in mind.\n\n— disha"}
            </p>
            <a href={`mailto:${siteContent.contact.email}`} className={pillButton}>
              {siteContent.contact.email} <span aria-hidden>↗</span>
            </a>
          </div>
        ),
      };
    case "works":
      return {
        title: "Works",
        body: (
          <ul className="divide-y divide-ink/10">
            {folderRows.map((r) => (
              <li key={r.id}>
                <button onClick={() => open(r.id)} className="w-full flex items-center gap-3 py-2.5 text-left hover:bg-ink/[0.04] rounded-md px-2">
                  <FolderGlyph color={r.color} size={26} />
                  <span className="font-body text-[14px] text-ink flex-1">{r.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">{r.kind}</span>
                </button>
              </li>
            ))}
          </ul>
        ),
      };
    case "trash":
      return {
        title: "Trash",
        body: (
          <div className="py-6 text-center">
            <p className="font-display italic text-2xl text-ink/80">Trash is empty.</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50 mt-2">no bad ideas kept here</p>
          </div>
        ),
      };
    default:
      return null;
  }
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

function FolderGlyph({ color, size = 72 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 80 64" aria-hidden>
      <path d="M4 10a6 6 0 0 1 6-6h18l6 7h36a6 6 0 0 1 6 6v6H4z" fill={color} style={{ filter: "brightness(0.82)" }} />
      <rect x="4" y="16" width="72" height="44" rx="6" fill={color} />
      <rect x="4" y="16" width="72" height="44" rx="6" fill="url(#folderShine)" />
      <rect x="10" y="20" width="60" height="1.5" rx="0.75" fill="#fff" opacity="0.45" />
      <defs>
        <linearGradient id="folderShine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#000" stopOpacity="0.06" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FileGlyph({ ext }: { ext: string }) {
  return (
    <div className="relative w-[50px] h-[64px] drop-shadow-[0_4px_6px_rgba(61,28,36,0.2)]">
      <div className="absolute inset-0 bg-white" style={{ clipPath: "polygon(0 0, 70% 0, 100% 22%, 100% 100%, 0 100%)" }}>
        <div className="absolute left-[16%] right-[16%] top-[32%] space-y-[4px]">
          <div className="h-[2px] bg-ink/15" />
          <div className="h-[2px] bg-ink/15" />
          <div className="h-[2px] w-2/3 bg-ink/15" />
        </div>
      </div>
      <div className="absolute top-0 right-0 w-[30%] h-[22%] bg-ink/10" style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }} />
      <span className="absolute bottom-[10%] left-1/2 -translate-x-1/2 px-1 rounded-[3px] bg-coral text-white font-mono text-[7px] uppercase tracking-[0.1em]">
        {ext}
      </span>
    </div>
  );
}

/** Soft drawn flower for the wallpaper */
function Bloom({ style, color, petals = 6 }: { style: CSSProperties; color: string; petals?: number }) {
  return (
    <svg viewBox="-50 -50 100 100" className="absolute pointer-events-none" style={style} aria-hidden>
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse key={i} cx="0" cy="-22" rx="13" ry="26" fill={color} opacity="0.55" transform={`rotate(${(360 / petals) * i})`} />
      ))}
      <circle r="7" fill="#F7D56E" opacity="0.9" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Widgets
// ---------------------------------------------------------------------------

function useNow() {
  // null until mounted, so the server and browser render the same markup
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function ClockWidget({ now }: { now: Date | null }) {
  const h = now ? now.getHours() % 12 : 10;
  const m = now ? now.getMinutes() : 10;
  const s = now ? now.getSeconds() : 0;
  const hand = (deg: number): CSSProperties => ({ transform: `rotate(${deg}deg)` });
  return (
    <div className="desk-pop w-[96px] h-[96px] md:w-[112px] md:h-[112px] rounded-[24px] bg-white/75 backdrop-blur-md shadow-[0_8px_20px_rgba(61,28,36,0.15)] p-2.5">
      <div className="relative w-full h-full rounded-full bg-white">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="absolute left-1/2 top-1/2 h-full w-px" style={{ transform: `translate(-50%,-50%) rotate(${i * 30}deg)` }}>
            <div className={`mx-auto ${i % 3 === 0 ? "h-2 w-[2px] bg-ink" : "h-1.5 w-px bg-ink/50"}`} />
          </div>
        ))}
        <div className="absolute left-1/2 bottom-1/2 w-[3px] h-[26%] -ml-[1.5px] bg-ink rounded-full origin-bottom" style={hand(h * 30 + m / 2)} />
        <div className="absolute left-1/2 bottom-1/2 w-[2px] h-[36%] -ml-px bg-ink rounded-full origin-bottom" style={hand(m * 6)} />
        <div className="absolute left-1/2 bottom-1/2 w-px h-[38%] bg-coral origin-bottom" style={hand(s * 6)} />
        <div className="absolute left-1/2 top-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full bg-coral" />
      </div>
    </div>
  );
}

function CalendarWidget({ now }: { now: Date | null }) {
  const month = now ? now.toLocaleString("en", { month: "short" }) : "";
  const day = now ? now.getDate() : "";
  const weekday = now ? now.toLocaleString("en", { weekday: "long" }) : "";
  return (
    <div className="desk-pop w-[96px] h-[96px] md:w-[112px] md:h-[112px] rounded-[24px] bg-white/80 backdrop-blur-md shadow-[0_8px_20px_rgba(61,28,36,0.15)] overflow-hidden flex flex-col">
      <div className="bg-coral text-white text-center font-mono text-[10px] uppercase tracking-[0.18em] py-1.5 min-h-[25px]">{month}</div>
      <div className="flex-1 flex flex-col items-center justify-center">
        <span className="font-display text-5xl leading-none text-ink">{day}</span>
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/50 mt-1">{weekday}</span>
      </div>
    </div>
  );
}

function NowPlaying() {
  return (
    <div className="desk-pop flex items-center gap-3 rounded-full bg-white/70 backdrop-blur-md shadow-[0_6px_16px_rgba(61,28,36,0.12)] pl-2 pr-4 py-1.5 whitespace-nowrap">
      <span className="w-7 h-7 rounded-full bg-ink text-ivory flex items-center justify-center text-[10px]">▶</span>
      <span className="flex flex-col">
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/50">now playing</span>
        <span className="font-body text-[12px] text-ink leading-tight">open to internships &amp; freelance</span>
      </span>
      <span className="flex items-end gap-[2px] h-4 ml-1" aria-hidden>
        {[0.5, 0.9, 0.6, 1, 0.7].map((v, i) => (
          <span key={i} className="eq-bar w-[3px] bg-coral rounded-full" style={{ height: `${v * 100}%`, animationDelay: `${i * 0.12}s` }} />
        ))}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dock
// ---------------------------------------------------------------------------

const dockApps = [
  { id: "works", label: "Works", bg: "linear-gradient(160deg,#9CC8E4,#5E93BD)", glyph: "folder" },
  { id: "say-hi", label: "Mail", bg: "linear-gradient(160deg,#7FB6F0,#3E7FD6)", glyph: "mail" },
  { id: "resume", label: "Résumé", bg: "linear-gradient(160deg,#FFF6D8,#F7D56E)", glyph: "notes" },
  { id: "editorial", label: "Editorial & Publication", bg: "linear-gradient(160deg,#F2836B,#DE5336)", glyph: "book" },
  { id: "trash", label: "Trash", bg: "linear-gradient(160deg,#E6E2DE,#B9B3AE)", glyph: "trash" },
] as const;

function DockGlyph({ glyph }: { glyph: (typeof dockApps)[number]["glyph"] }) {
  const common = "w-[55%] h-[55%]";
  switch (glyph) {
    case "folder":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="#fff" aria-hidden>
          <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden>
          <rect x="3" y="6" width="18" height="12" rx="2" fill="#fff" fillOpacity="0.25" />
          <path d="M3.5 7l8.5 6 8.5-6" />
        </svg>
      );
    case "notes":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="#3D1C24" strokeOpacity="0.55" strokeWidth="1.6" aria-hidden>
          <path d="M6 8h12M6 12h12M6 16h8" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden>
          <path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" />
          <path d="M12 6v13" />
        </svg>
      );
    case "trash":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="#5b5550" strokeWidth="1.6" aria-hidden>
          <path d="M5 7h14M9 7V5h6v2M7 7l1 12h8l1-12M10 10v6M14 10v6" />
        </svg>
      );
  }
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------

export default function WorksGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const now = useNow();

  // ---- Dragging icons around the desktop (tablet width and up) ----
  const screenRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<Record<string, { top: number; left: number }>>(() =>
    Object.fromEntries(desktopIcons.map((i) => [i.id, { top: parseFloat(i.top), left: parseFloat(i.left) }]))
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [lastMovedId, setLastMovedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const drag = useRef<{ id: string; x: number; y: number; top: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const startDrag = (e: React.PointerEvent<HTMLElement>, id: string) => {
    // A new press starts fresh: the browser doesn't always send a click at
    // the end of a drag, so don't let an old drag swallow this click.
    suppressClick.current = false;
    if (e.button !== 0 || !window.matchMedia("(min-width: 768px)").matches) return;
    drag.current = { id, x: e.clientX, y: e.clientY, ...positions[id], moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already gone; dragging still works while over the icon */
    }
  };

  const moveDrag = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const screen = screenRef.current;
    if (!d || !screen) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 5) return; // small wobble is still a click
    if (!d.moved) {
      d.moved = true;
      setDraggingId(d.id);
      setLastMovedId(d.id);
    }
    const rect = screen.getBoundingClientRect();
    const el = e.currentTarget;
    const maxLeft = 100 - (el.offsetWidth / rect.width) * 100;
    const maxTop = 100 - (el.offsetHeight / rect.height) * 100 - 14; // keep clear of the dock
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    setPositions((p) => ({
      ...p,
      [d.id]: {
        left: clamp(d.left + (dx / rect.width) * 100, 0, maxLeft),
        top: clamp(d.top + (dy / rect.height) * 100, 5, maxTop),
      },
    }));
  };

  const endDrag = () => {
    if (drag.current?.moved) suppressClick.current = true;
    drag.current = null;
    setDraggingId(null);
  };

  const copyLayout = async () => {
    const lines = desktopIcons.map((i) => {
      const pos = positions[i.id];
      const extra = i.kind === "folder" ? `color: "${i.color}"` : `ext: "${i.ext}"`;
      return `  { id: "${i.id}", kind: "${i.kind}", label: "${i.label}", ${extra}, top: "${pos.top.toFixed(1)}%", left: "${pos.left.toFixed(1)}%" },`;
    });
    const text = `const desktopIcons: IconDef[] = [\n${lines.join("\n")}\n];`;
    console.log(text);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard blocked: the layout is in the console */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const router = useRouter();

  /** Folders with their own page go straight there; the rest open a window */
  const pageFor: Record<string, string> = {
    "social-media": "/works/social-media",
    styling: "/works/styling",
    "campaign-design": "/works/campaign-design",
  };

  const open = (id: string) => {
    setSelected(id);
    if (pageFor[id]) {
      setOpenId(null);
      router.push(pageFor[id]);
      return;
    }
    setOpenId(id);
  };

  // Escape closes the window
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  // Window "zooms" open
  useEffect(() => {
    if (!openId || !windowRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(windowRef.current, { scale: 0.6, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.4)" });
  }, [openId]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".computer", start: "top 80%" } });
      tl.from(".computer", { y: 80, opacity: 0, duration: 1, ease: "power3.out" });
      tl.from(".desk-pop", { scale: 0.6, opacity: 0, duration: 0.5, stagger: 0.06, ease: "back.out(1.8)" }, "-=0.35");
    },
    { scope: containerRef }
  );

  const time = now ? now.toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" }) : "";
  const date = now ? now.toLocaleDateString("en", { weekday: "short", day: "numeric", month: "short" }) : "";
  const win = openId ? windowFor(openId, open) : null;

  return (
    <section data-bg="ivory" id="work" className="relative py-24 px-3 md:px-6 lg:px-[7vw] lg:py-32" ref={containerRef}>
      {/* Section header */}
      <div className="mb-14 lg:mb-20 flex flex-col items-center text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/60 mb-6">03 — Selected Work</span>
        <h2 className="font-display text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] tracking-tight">MY WORKS</h2>
      </div>

      <div className="computer relative max-w-[900px] mx-auto">
        {/* Retro CRT case */}
        <div className="relative rounded-[20px] md:rounded-[26px] px-[4.5%] pt-[4.5%] bg-[linear-gradient(180deg,#F5EFE0_0%,#ECE3CF_55%,#E0D5BC_100%)] shadow-[0_50px_90px_-35px_rgba(61,28,36,0.5),inset_0_3px_0_rgba(255,255,255,0.9),inset_3px_0_0_rgba(255,255,255,0.5),inset_-4px_0_0_rgba(61,28,36,0.06),inset_0_-5px_0_rgba(61,28,36,0.1)]">
          {/* Bezel: the recessed frame around the glass */}
          <div className="rounded-[16px] md:rounded-[22px] p-2.5 md:p-[18px] bg-[linear-gradient(180deg,#D8CCB2,#E6DCC7)] shadow-[inset_0_6px_14px_rgba(61,28,36,0.28),inset_0_-2px_0_rgba(255,255,255,0.7)]">
          {/* Screen (slightly curved glass) */}
          <div
            ref={screenRef}
            className="relative rounded-[18px] md:rounded-[26px] overflow-hidden aspect-[3/4.6] md:aspect-[4/3] shadow-[0_0_0_3px_#2a1a1d]"
            style={{
              background:
                "radial-gradient(at 18% 22%, #F6B7A5 0, transparent 45%), radial-gradient(at 82% 18%, #B4D3E6 0, transparent 45%), radial-gradient(at 72% 82%, #C9BEE3 0, transparent 50%), radial-gradient(at 12% 88%, #F7D9A8 0, transparent 45%), #FBEADF",
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
          >
            {/* Wallpaper flowers */}
            <Bloom color="#DE5336" style={{ width: "34%", top: "-10%", right: "-8%", transform: "rotate(12deg)" }} />
            <Bloom color="#E9897A" petals={5} style={{ width: "26%", bottom: "-8%", left: "-6%", transform: "rotate(-20deg)" }} />
            <Bloom color="#B0A5C6" petals={7} style={{ width: "16%", top: "60%", left: "52%", opacity: 0.7 }} />

            {/* Menu bar */}
            <div className="absolute top-0 left-0 right-0 h-7 px-3 md:px-4 flex items-center justify-between bg-white/55 backdrop-blur-md z-20 font-body text-[11px] text-ink">
              <div className="flex items-center gap-3 md:gap-4">
                <span className="text-coral text-[13px] leading-none">✦</span>
                <span className="font-semibold">Disha</span>
                <span className="hidden sm:inline text-ink/70">File</span>
                <span className="hidden sm:inline text-ink/70">Edit</span>
                <span className="hidden sm:inline text-ink/70">View</span>
                <span className="hidden sm:inline text-ink/70">Go</span>
              </div>
              <div className="flex items-center gap-3 text-ink/80">
                <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden>
                  <path d="M7 9.5l1.6-1.9a2.4 2.4 0 0 0-3.2 0zM3.4 5.3a5.2 5.2 0 0 1 7.2 0l1-1.2a6.8 6.8 0 0 0-9.2 0zM.8 2.2a9 9 0 0 1 12.4 0" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span className="hidden sm:inline">{date}</span>
                <span className="tabular-nums">{time}</span>
              </div>
            </div>

            {/* Widgets */}
            <div className="hidden lg:block absolute top-[9%] left-1/2 -translate-x-1/2 z-10">
              <NowPlaying />
            </div>
            <div className="absolute top-[8%] md:top-[12%] left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[5%] flex gap-3 z-10">
              <CalendarWidget now={now} />
              <ClockWidget now={now} />
            </div>
            <div className="desk-pop hidden md:flex absolute top-[47%] right-[7%] w-[140px] lg:w-[150px] aspect-square rotate-[3deg] bg-[#F7D56E] shadow-[0_8px_16px_rgba(61,28,36,0.18)] p-4 items-center justify-center text-center z-10">
              <span className="font-display italic text-ink text-[20px] lg:text-[22px] leading-tight">drag the folders around, click to peek inside</span>
            </div>

            {/* Desktop icons: a grid on phones, scattered from md up */}
            <div className="absolute inset-x-0 top-[34%] grid grid-cols-3 gap-y-5 px-3 md:contents">
              {desktopIcons.map((icon) => (
                <button
                  key={icon.id}
                  onClick={() => {
                    // a drag ends with a click event; don't open the window for it
                    if (suppressClick.current) {
                      suppressClick.current = false;
                      return;
                    }
                    open(icon.id);
                  }}
                  onPointerDown={(e) => startDrag(e, icon.id)}
                  onPointerMove={moveDrag}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  className={`desk-pop group md:absolute flex flex-col items-center w-full md:w-[110px] outline-none select-none md:touch-none md:cursor-grab ${
                    draggingId === icon.id ? "md:cursor-grabbing z-[25]" : lastMovedId === icon.id ? "z-[15]" : "z-10"
                  }`}
                  style={{ top: `${positions[icon.id].top}%`, left: `${positions[icon.id].left}%` }}
                >
                  <span
                    className={`p-1.5 rounded-lg transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 ${
                      draggingId === icon.id ? "scale-110 -rotate-3 drop-shadow-[0_10px_12px_rgba(61,28,36,0.25)]" : ""
                    }`}
                  >
                    {icon.kind === "folder" ? <FolderGlyph color={icon.color!} /> : <FileGlyph ext={icon.ext!} />}
                  </span>
                  <span
                    className={`mt-1 px-2 py-[1px] rounded-[4px] font-body text-[11px] md:text-[12px] font-semibold leading-tight text-center transition-colors ${
                      selected === icon.id
                        ? "bg-[#3E7FD6] text-white"
                        : "bg-white/55 text-ink group-focus-visible:bg-[#3E7FD6] group-focus-visible:text-white"
                    }`}
                  >
                    {icon.label}
                    {icon.ext ? `.${icon.ext}` : ""}
                  </span>
                </button>
              ))}
            </div>

            {/* Open window */}
            {win && (
              <div
                ref={windowRef}
                role="dialog"
                aria-label={win.title}
                className="absolute z-30 inset-x-[4%] top-[9%] bottom-[15%] md:inset-x-auto md:left-1/2 md:-ml-[260px] md:w-[520px] md:top-[13%] md:bottom-auto md:max-h-[68%] flex flex-col rounded-xl bg-[#FDF9F1]/95 backdrop-blur-xl shadow-[0_24px_60px_rgba(61,28,36,0.35)] ring-1 ring-ink/10 overflow-hidden"
              >
                {/* Title bar */}
                <div className="relative h-9 shrink-0 flex items-center px-3 bg-ink/[0.04] border-b border-ink/10">
                  <div className="flex gap-1.5">
                    <button
                      aria-label="Close window"
                      onClick={() => setOpenId(null)}
                      className="w-3 h-3 rounded-full bg-[#F2665A] hover:brightness-90 flex items-center justify-center text-[9px] leading-none text-transparent hover:text-ink/60"
                    >
                      ×
                    </button>
                    <span className="w-3 h-3 rounded-full bg-[#F6BE4F]" />
                    <span className="w-3 h-3 rounded-full bg-[#5FC454]" />
                  </div>
                  <span className="absolute left-1/2 -translate-x-1/2 font-body text-[12px] font-semibold text-ink/70">{win.title}</span>
                </div>
                <div className="p-4 md:p-5 overflow-y-auto" data-lenis-prevent>
                  {win.body}
                </div>
              </div>
            )}

            {/* Dock */}
            <div className="absolute bottom-[2.5%] left-1/2 -translate-x-1/2 z-20 flex items-end gap-2 md:gap-2.5 px-2.5 py-2 rounded-2xl bg-white/45 backdrop-blur-xl ring-1 ring-white/60 shadow-[0_10px_30px_rgba(61,28,36,0.18)]">
              {dockApps.map((app, i) => (
                <div key={app.id} className="flex items-end">
                  {i === dockApps.length - 1 && <span className="w-px h-9 bg-ink/15 mr-2 md:mr-2.5 self-center" />}
                  <button
                    onClick={() => open(app.id)}
                    aria-label={app.label}
                    className="group relative w-9 h-9 md:w-11 md:h-11 rounded-[11px] md:rounded-[13px] flex items-center justify-center shadow-[0_3px_8px_rgba(61,28,36,0.2),inset_0_1px_0_rgba(255,255,255,0.5)] origin-bottom transition-transform duration-200 ease-out hover:scale-[1.35] hover:-translate-y-1.5"
                    style={{ background: app.bg }}
                  >
                    <DockGlyph glyph={app.glyph} />
                    <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink/80 text-ivory font-body text-[10px] px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity scale-75">
                      {app.label}
                    </span>
                  </button>
                </div>
              ))}
            </div>

            {/* CRT glass: faint scanlines, curved-edge vignette and a glare */}
            <div className="pointer-events-none absolute inset-0 z-40 bg-[repeating-linear-gradient(0deg,rgba(61,28,36,0.035)_0px,rgba(61,28,36,0.035)_1px,transparent_1px,transparent_3px)]" />
            <div className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] shadow-[inset_0_0_70px_rgba(42,26,29,0.35),inset_0_0_14px_rgba(42,26,29,0.35)]" />
            <div className="pointer-events-none absolute inset-0 z-40 bg-[radial-gradient(ellipse_at_28%_12%,rgba(255,255,255,0.32)_0%,rgba(255,255,255,0)_45%)]" />
          </div>
          </div>

          {/* Chin: badge on the left, buttons & knobs on the right */}
          <div className="flex items-center justify-between px-1 md:px-2 py-4 md:py-6">
            <div className="flex items-center gap-2">
              <span className="font-display italic text-ink/45 text-sm md:text-base">disha</span>
              <span className="hidden sm:inline font-mono text-[8px] uppercase tracking-[0.2em] text-ink/35">DB-2026</span>
            </div>
            <div className="flex items-center gap-1.5 md:gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="w-3.5 md:w-5 h-2 md:h-2.5 rounded-[3px] bg-[linear-gradient(180deg,#EFE7D6,#D6CAB0)] shadow-[0_1px_0_rgba(255,255,255,0.8),inset_0_-1px_0_rgba(61,28,36,0.15),0_1px_2px_rgba(61,28,36,0.2)]" />
              ))}
              <span className="w-3 h-3 md:w-4 md:h-4 ml-1 md:ml-2 rounded-full bg-[#D8CBB0] shadow-[0_1px_2px_rgba(61,28,36,0.3),inset_0_1px_0_rgba(255,255,255,0.7)]" />
              <span className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#D8CBB0] shadow-[0_1px_2px_rgba(61,28,36,0.3),inset_0_1px_0_rgba(255,255,255,0.7)]" />
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 ml-1 md:ml-2 rounded-full bg-[#7BD389] shadow-[0_0_6px_#7BD389]" />
            </div>
          </div>
        </div>

        {/* Neck + round pedestal */}
        <div className="flex flex-col items-center -mt-px">
          <div className="w-[34%] h-4 md:h-6 bg-[linear-gradient(180deg,#D6CAB0,#E8DEC9)] [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)]" />
          <div className="relative w-[46%] h-6 md:h-9 rounded-[50%] bg-[linear-gradient(180deg,#F6C7BB,#E7A796)] shadow-[0_18px_30px_-12px_rgba(61,28,36,0.4),inset_0_3px_0_rgba(255,255,255,0.45),inset_0_-4px_0_rgba(61,28,36,0.1)]" />
        </div>

        {/* Dev-only: copy the current icon positions to paste into desktopIcons */}
        {process.env.NODE_ENV === "development" && (
          <div className="hidden md:flex justify-center mt-6">
            <button
              onClick={copyLayout}
              className="font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full border border-dashed border-ink/30 text-ink/60 hover:text-ink hover:border-ink/60"
            >
              {copied ? "layout copied ✓ — paste it to Claude" : "copy layout (dev only)"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
