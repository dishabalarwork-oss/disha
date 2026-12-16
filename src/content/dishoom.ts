// Dishoom: From Page to Plate. Text and images for the website case study
// (src/components/DishoomShowcase.tsx). Edit freely.

const img = (f: string) => `/images/editorial/dishoom/${f}`;

export const dishoom = {
  title: "Dishoom",
  subtitle: "from page to plate.",
  year: "2026",
  url: "https://dishoom-page-to-plate.vercel.app/",
  urlLabel: "dishoom-page-to-plate.vercel.app",
  partner: "Punarva Rajpurohit",
  intro:
    "The cookbook Dishoom: From Bombay with Love, rebuilt as a publication you can walk through, order from and cook with.",
  stack: ["React", "Tailwind CSS", "Three.js", "GSAP", "Vercel"],

  screens: {
    home: img("home.jpg"),
    phonePostcard: img("phone-postcard.jpg"),
    phoneRoute: img("phone-route.jpg"),
    phoneStop: img("phone-stop.jpg"),
    cafe: img("cafe.jpg"),
    menu: img("menu.jpg"),
    captain: img("captain.jpg"),
    table: img("table.jpg"),
    cook: img("cook.jpg"),
    cookStep: img("cook-step.jpg"),
    tiffin: img("tiffin.jpg"),
    ar: img("ar.jpg"),
  },

  /** What the printed book can't do, and what we built in response */
  gaps: [
    { gap: "Places are described, not experienced", built: "Seven stops and a 3D Irani café to walk around" },
    { gap: "Technique is hard to learn from still pictures", built: "Cook mode, one step at a time, with timers" },
    { gap: "Recipes lean on other sections", built: "Every dish complete on one page" },
    { gap: "Awkward to use while cooking", built: "Large text and tick-off ingredients, on any phone" },
    { gap: "Past and present stay apart", built: "Postcards, tickets and old papers beside today's city" },
  ],

  path: [
    { verb: "Open", rest: "the letter" },
    { verb: "Walk", rest: "seven stops" },
    { verb: "Sit", rest: "in the café" },
    { verb: "Order", rest: "from the Captain" },
    { verb: "Cook", rest: "step by step" },
    { verb: "Take home", rest: "your tiffin" },
  ],

  /** Three hours of the day, for the "Walk the day" switcher */
  hours: [
    { time: "7:00 am", place: "Malabar Hill", src: img("walk-morning.jpg") },
    { time: "1:00 pm", place: "Churchgate", src: img("walk-afternoon.jpg") },
    { time: "12:00 am", place: "Marine Drive", src: img("walk-midnight.jpg") },
  ],

  palette: [
    { name: "Postcard", hex: "#ECE0CA" },
    { name: "Page", hex: "#F8F0E5" },
    { name: "Café wood", hex: "#2A1D15" },
    { name: "Terracotta", hex: "#BD5D33" },
    { name: "Teal", hex: "#477E85" },
    { name: "Street sign", hex: "#2D4B87" },
  ],
  artefacts: [
    { src: img("stamp.jpg"), label: "Stamp" },
    { src: img("ticket.jpg"), label: "Suburban ticket" },
    { src: img("paper.jpg"), label: "Morning paper" },
  ],

  outcome: [
    { goal: "Place", result: "Met", note: "Walk the city, stand in the café." },
    { goal: "Linked recipes", result: "Met", note: "Each dish is complete on its own." },
    { goal: "Use while cooking", result: "Met", note: "Cook mode, servings, shopping list." },
    { goal: "Technique", result: "Partly", note: "Folding and rolling still need video." },
    { goal: "Past and present", result: "Partly", note: "Old photographs don't respond yet." },
  ],

  photoCredits: "Palak Pitroda, Dakshita Naik, Anirudh, Harsh Kondekar, Zoshua Colah, Hamid Roshaan and Sidharth Kumar",
};
