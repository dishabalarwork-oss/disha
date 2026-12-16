// ============================================================================
// SOCIAL MEDIA DASHBOARD — one entry per account.
// Any section left empty ([] or undefined) is hidden on the dashboard.
// Images live in public/images/social/<account>/.
// ============================================================================

export type Reel = {
  /** Thumbnail image */
  src: string;
  /** Short name for the reel cover (shown when enlarged) */
  title: string;
  views: number;
  /** Optional link to the reel on Instagram */
  href?: string;
};

/** A client account (used when you managed several accounts for an agency) */
export type ClientAccount = {
  name: string;
  handle: string;
  url: string;
  /** What the brand is, a few words */
  category: string;
  /** Screenshot of the Instagram grid (posts only, no phone header) */
  grid: string;
};

export type SocialAccount = {
  id: string;
  brand: string;
  /** Instagram handle; leave out for an agency */
  handle?: string;
  url?: string;
  /** One line about the brand */
  about: string;
  /** The brand idea / concept, a short paragraph */
  concept: string;
  /** A first-person line about your work, shown big next to the phone */
  summary: string;
  role: string;
  period: string;
  /** Brand colours used to theme this account's dashboard */
  theme: { accent: string; deep: string; soft: string };
  whatIDid: string[];
  reels: Reel[];
  /** A carousel post, slides in order */
  carousel?: { title: string; caption: string; slides: string[] };
  /** Other design pieces (menus, posters…) */
  extras?: { title: string; caption: string; images: string[] };

  // ---- For agency / project-manager work ----
  /** Heading shown above the summary (defaults to "Social Media") */
  workTitle?: string;
  clients?: ClientAccount[];
  /** Your workflow, step by step */
  process?: { title: string; text: string }[];
  /** A short note shown with the process, e.g. lead time */
  processNote?: string;
  /** Content calendar screenshots */
  calendars?: { label: string; src: string; caption?: string }[];
};

const d = "/images/social/daintea";

export const socialAccounts: SocialAccount[] = [
  {
    id: "daintea",
    brand: "Daintea Matcha",
    handle: "@daintea.matcha",
    url: "https://www.instagram.com/daintea.matcha/",
    about: "A matcha bar and brand, with Dan the owl as its mascot. I joined right at launch.",
    concept:
      "Daintea is a matcha bar built around one word: dainty. The idea is that the matcha ritual should feel luxurious, graceful and refined, and the brand's mascot, Dan the owl, gives it a playful voice. Even the name was a launch moment: a carousel explaining that 'Daintea' is not a typo.",
    summary:
      "I joined at launch and designed the posts and carousels, and looked after the feed's aesthetic: the covers and how the grid looks as a whole.",
    role: "Posts & Feed Design",
    period: "From launch to 21 Jan",
    theme: { accent: "#3F7D2C", deep: "#1F3D1A", soft: "#EEF3DC" },
    whatIDid: [
      "Designed posts & carousels",
      "Designed the matcha menu",
      "Feed aesthetics",
      "Reel covers for the grid",
    ],
    reels: [
      { src: `${d}/reels/reel-01.jpg`, title: "Justice for ₹600 matcha", views: 565 },
      { src: `${d}/reels/reel-02.jpg`, title: "Strawberry cold foam matcha", views: 922 },
      { src: `${d}/reels/reel-03.jpg`, title: "Mango matcha latte", views: 1230 },
      { src: `${d}/reels/reel-04.jpg`, title: "The calmer you are…", views: 80800 },
      { src: `${d}/reels/reel-05.jpg`, title: "What if a logo could come to life", views: 2537 },
      { src: `${d}/reels/reel-06.jpg`, title: "This is your sign", views: 335 },
      { src: `${d}/reels/reel-07.jpg`, title: "Strawberry matcha latte", views: 3504 },
      { src: `${d}/reels/reel-08.jpg`, title: "Do you wanna go grab matcha?", views: 1831 },
      { src: `${d}/reels/reel-09.jpg`, title: "Ye sachme bhot achi hai yar", views: 45500 },
      { src: `${d}/reels/reel-10.jpg`, title: "A very Dainty new year", views: 801 },
      { src: `${d}/reels/reel-11.jpg`, title: "Find someone who matchas your obsession", views: 1414 },
      { src: `${d}/reels/reel-12.jpg`, title: "Daintea matcha pouch", views: 5062 },
      { src: `${d}/reels/reel-13.jpg`, title: "Strawberry matcha latte (still life)", views: 1060 },
      { src: `${d}/reels/reel-14.jpg`, title: "When life gives you tangerines", views: 1272 },
      { src: `${d}/reels/reel-15.jpg`, title: "The perfect matcha latte recipe", views: 1350 },
      { src: `${d}/reels/reel-16.jpg`, title: "Daintea & bougainvillea", views: 1709 },
      { src: `${d}/reels/reel-17.jpg`, title: "My secret to slow down", views: 1450 },
      { src: `${d}/reels/reel-18.jpg`, title: "Iced matcha", views: 2460 },
    ],
    carousel: {
      title: "The name story",
      caption: "A launch carousel explaining the name (dainty + tea) and introducing Dan the owl.",
      slides: [1, 2, 3, 4, 5].map((n) => `${d}/carousel-0${n}.jpg`),
    },
    extras: {
      title: "Matcha menu",
      caption: "Menu design for the bar: drinks and desserts, with Dan's favourites marked.",
      images: [1, 2, 3].map((n) => `${d}/menu-0${n}.jpg`),
    },
  },
  {
    id: "brand-buzzer",
    brand: "Brand Buzzer",
    about: "A digital marketing agency.",
    concept:
      "Brand Buzzer is a digital marketing agency. I ran five client accounts side by side, from a heritage hotel in Jaipur to a namkeen brand, and was the link between each client and the design team.",
    workTitle: "Project Management",
    summary:
      "I planned every post, wrote the captions, briefed and guided the designers, and took each post through client feedback and approval, always 10 days before it went live.",
    role: "Social Media & Project Manager",
    period: "May – Sep 2026 · Remote",
    theme: { accent: "#B4532A", deep: "#3D1C24", soft: "#F6E7DC" },
    whatIDid: ["Content calendars", "Captions & copy", "Briefing designers", "Client communication", "Feedback & revisions"],
    reels: [],
    clients: [
      { name: "Hotel Mahadev Villa", handle: "@hotelmahadevvilla", url: "https://www.instagram.com/hotelmahadevvilla/", category: "Hotel · Jaipur", grid: "/images/social/brand-buzzer/grid-mahadev.jpg" },
      { name: "Dye It Yourself", handle: "@dyeityourself", url: "https://www.instagram.com/dyeityourself/", category: "Tie-dye workshops · Jaipur", grid: "/images/social/brand-buzzer/grid-dye.jpg" },
      { name: "Harish Namkeen", handle: "@harishnamkeen", url: "https://www.instagram.com/harishnamkeen/", category: "Snack brand", grid: "/images/social/brand-buzzer/grid-harish.jpg" },
      { name: "Aakash Retreat", handle: "@aakashretreatoffical", url: "https://www.instagram.com/aakashretreatoffical/", category: "Rooms, banquets & lawns · Bhopal", grid: "/images/social/brand-buzzer/grid-aakash.jpg" },
      { name: "Singh Billiards & Sports", handle: "@singhbilliards_sports", url: "https://www.instagram.com/singhbilliards_sports/", category: "Billiards & bowling", grid: "/images/social/brand-buzzer/grid-singh.jpg" },
    ],
    process: [
      { title: "Plan", text: "Every post planned in Airtable: the date, the idea, the format, and festivals coming up." },
      { title: "Write", text: "The post copy and the caption, written for each brand's voice." },
      { title: "Reference", text: "Visual references added so the designers knew the direction." },
      { title: "Design", text: "The design team created the post from the brief." },
      { title: "Review", text: "I checked each design and asked for changes where needed." },
      { title: "Approve", text: "Sent to the client on WhatsApp or email; feedback implemented." },
      { title: "Post", text: "Published once approved." },
    ],
    processNote: "Every post ready 10 days before it went live",
    calendars: [
      { label: "Dye It Yourself", src: "/images/social/brand-buzzer/calendar-dye-1.jpg" },
      { label: "Dye It Yourself", src: "/images/social/brand-buzzer/calendar-dye-2.jpg" },
      { label: "Harish Namkeen", src: "/images/social/brand-buzzer/calendar-harish.jpg" },
    ],
  },
];
