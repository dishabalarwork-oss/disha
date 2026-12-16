// ============================================================================
// STYLING — one entry per look. Each look becomes two pages:
//   1. Concept: moodboard collage, title, concept, how I worked
//   2. Final output: the photos
// Looks alternate left/right down the page.
// Images live in public/images/styling/<look>/.
// ============================================================================

export type StylingLook = {
  id: string;
  /** Title in two parts: the first is set in serif caps, the second in script */
  title: [string, string];
  /** e.g. "Editorial" */
  kind: string;
  location?: string;
  /** Concept note, one string per paragraph */
  concept: string[];
  keywords: string[];
  /** Colour palette: name + hex */
  palette: { name: string; hex: string }[];
  /** Moodboards; the first is shown largest */
  moodboards: string[];
  /** Optional CSS mask that cuts a single moodboard out of its background */
  boardMask?: { image: string; size: string; position: string };
  /** Cut-out board of the pieces */
  lookBoard?: string;
  /** Board of accessories */
  accessories?: string;
  /** Page colours: concept page, photo page, accent for the script title */
  colors: { concept: string; finals: string; accent: string };
  /** How you worked: styling + creative direction, one string per paragraph */
  process: string[];
  /** Final photos; the first is the hero */
  finals: string[];
  credits?: { role: string; name: string }[];
};

const g = "/images/styling/gold-fish";
const mb = "/images/styling/military-brats";
const rn = "/images/styling/retro-nomad";

export const stylingLooks: StylingLook[] = [
  {
    id: "the-gold-fish",
    title: ["The Gold", "Fish"],
    kind: "Editorial",
    location: "Sassoon Docks, Mumbai",
    concept: [
      "This editorial explores the evolving identity of Koli fisherwomen by merging their rich sartorial heritage with contemporary fashion. Crisp cotton sarees, checkered blouses, and layers of gold jewelry remain at the core, but are reimagined with modern styling. The result is a visual dialogue between tradition and urban influence, set against the raw, textured backdrop of Sassoon Docks.",
      "Authentic Koli attire is layered with fishnet stockings, structured corsets, and industrial metallic accents. Fishing net textures drape over silhouettes, and metallic fabrics mimic the glimmer of fish scales. The palette (deep blues, rusted reds, and sandy neutrals) echoes the sea's ever-changing hues.",
    ],
    keywords: ["fish net", "pop of colours", "lux not street", "gold jewellery", "ropes", "textures", "raw", "alluring", "goddess / worship"],
    palette: [
      { name: "deep blue", hex: "#1F3B57" },
      { name: "net green", hex: "#1E5B4F" },
      { name: "rusted red", hex: "#9C3B22" },
      { name: "gold", hex: "#C99A3B" },
      { name: "sand", hex: "#D8C3A0" },
    ],
    moodboards: [`${g}/moodboard-02.jpg`, `${g}/moodboard-01.jpg`],
    lookBoard: `${g}/look-board.jpg`,
    colors: { concept: "#152036", finals: "#5A1D17", accent: "#E7B04B" },
    process: [
      "I started from the Koli fisherwoman: her gold, her drape and the docks she works on. I built the moodboards around that world, then pulled pieces that could carry it into an editorial: a metallic draped dress to read as fish scales, a gold coin belt and statement earrings, an olive parka, and fishermen's waders.",
      "On set at Sassoon Docks, I worked the location into the styling: the baskets, buoys and fishing nets became props and texture, and the wet hair and glowing skin kept the look raw but alluring.",
    ],
    finals: [`${g}/final-01.jpg`, `${g}/final-02.jpg`, `${g}/final-03.jpg`, `${g}/final-04.jpg`, `${g}/final-05.jpg`],
  },
  {
    id: "military-brats",
    title: ["Military", "Brats"],
    kind: "Editorial",
    concept: [
      "This photo shoot explores the internal conflict of military brats—children of disciplined military personnel—who find themselves torn between the structured expectations of their upbringing and their desire for individuality and rebellion. It dives into their journey of self-expression, rebellion, and the tug-of-war between parental legacy and personal aspirations using the maximalist energy.",
    ],
    keywords: [
      "belts, chains & charms",
      "pins, buttons, patches galore",
      "grit and glitter",
      "riot of textures",
      "loud & layered",
      "red accents & military green",
      "badass energy",
    ],
    palette: [
      { name: "military green", hex: "#5A5C3A" },
      { name: "red", hex: "#B3261E" },
      { name: "gold", hex: "#C9A24B" },
      { name: "black leather", hex: "#151414" },
      { name: "canvas", hex: "#CDB894" },
    ],
    moodboards: [`${mb}/moodboard-01.jpg`],
    // keeps the paper collage and its two circles, drops the screenshot background
    boardMask: {
      image:
        "linear-gradient(#000,#000), radial-gradient(closest-side, #000 99%, transparent 100%), radial-gradient(closest-side, #000 99%, transparent 100%)",
      size: "69.4% 85.1%, 42.8% 38.8%, 43.2% 39.2%",
      position: "65.8% 71%, 98.6% 0.8%, 0.9% 99.1%",
    },
    colors: { concept: "#1B1716", finals: "#5E1418", accent: "#E2557A" },
    process: [
      "I took the military uniform as the rule and then broke it: an olive blazer pinned edge to edge with gold and crystal brooches, chains and safety pins, stacked leather belts worn as a top, and a pin-up print scarf tied at the neck in place of a tie.",
      "Beauty carried the rebellion too: braids studded with safety pins, red yarn traced across the eye, and green shadow. On set, a canvas backdrop strung with red thread, camo netting and old tyres kept the whole look loud, layered and raw.",
    ],
    finals: [`${mb}/final-01.jpg`, `${mb}/final-02.jpg`, `${mb}/final-03.jpg`, `${mb}/final-04.jpg`, `${mb}/final-05.jpg`, `${mb}/final-06.jpg`],
  },
  {
    id: "retro-nomad",
    // Title taken from the look board ("Look 2 - Retro Nomad")
    title: ["Retro", "Nomad"],
    kind: "Editorial",
    concept: [
      "This editorial reimagines the 90s-2000s dad aesthetic with a female twist. Our muse owns her masculine style—whether she's a lesbian or just drawn to this look—mixing nostalgia with effortless cool. It's about confidence, attitude, and breaking gender norms.",
      "The styling features checkered and solid shirts with long, loose ties, suspenders with blazers or waist coats, and vintage safari suits. High-waisted pleated trousers complete the look, paired with loafers or chunky sneakers. The palette is neutral—earthy browns, muted blues, and classic blacks.",
      "The model's body language is relaxed yet assertive—hands in pockets, a casual slouch, or a confident lean. She moves with ease, adjusting her tie or lighting a cigarette, exuding quiet dominance and effortless style.",
    ],
    keywords: [
      "90s dad aesthetic",
      "masculine chic",
      "vintage menswear",
      "power dressing",
      "androgynous fashion",
      "gender-fluid",
      "prints: stripes & plaid",
      "retro / nostalgia",
      "effortless confidence",
      "vintage tones",
    ],
    palette: [
      { name: "earthy brown", hex: "#4A3125" },
      { name: "olive khaki", hex: "#7A7350" },
      { name: "muted blue", hex: "#6F97C9" },
      { name: "sock red", hex: "#E0412F" },
      { name: "classic black", hex: "#141414" },
    ],
    moodboards: [`${rn}/moodboard-01.jpg`, `${rn}/moodboard-02.jpg`],
    lookBoard: `${rn}/look-board.jpg`,
    accessories: `${rn}/accessories.jpg`,
    colors: { concept: "#241A15", finals: "#2C3646", accent: "#E8674F" },
    process: [
      "I built the look from a dad's wardrobe, worn oversized: a slouchy olive blazer over a light blue shirt with long cuffs, a brown argyle waistcoat, and wide pleated trousers cut off as culottes.",
      "The accessories did the talking: thick black frames, a worn leather man-bag held like a briefcase, and red crew socks pulled up into chunky black slides. Motion-blurred flash at night kept it feeling like a found 2000s snapshot.",
    ],
    finals: [`${rn}/final-01.jpg`, `${rn}/final-02.jpg`, `${rn}/final-03.jpg`, `${rn}/final-04.jpg`, `${rn}/final-05.jpg`, `${rn}/final-06.jpg`],
  },
];
