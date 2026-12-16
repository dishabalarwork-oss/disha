// ============================================================================
// CAMPAIGN DESIGN — Meghalaya, Where Adventure grows.
// Text comes from the Meghalaya brand manual. Images are photos and artwork
// cut from the manual and live in public/images/campaign/meghalaya/.
// ============================================================================

const m = "/images/campaign/meghalaya";

export const campaign = {
  name: "Meghalaya",
  tagline: "Where Adventure grows",
  question: "How far would you go?",
  year: "2026",

  photos: {
    overlook: `${m}/photo-overlook.jpg`,
    waterfall: `${m}/photo-waterfall-rappel.jpg`,
    rootBridge: `${m}/photo-root-bridge.jpg`,
    lakeMist: `${m}/photo-lake-mist.jpg`,
  },

  logo: {
    symbol: `${m}/logo-symbol.jpg`,
    onGreen: `${m}/logo-on-green.jpg`,
    reversed: `${m}/logo-mono-reversed.jpg`,
  },

  summary: "A destination brand and launch campaign that turns Meghalaya into one question for every traveller.",

  brief: [
    { title: "Overview", text: "Identity, guidelines and a launch campaign for Meghalaya Tourism." },
    { title: "Concept", text: "Adventure is saying yes to something unfamiliar. So the campaign asks one question: how far would you go?" },
    { title: "Process", text: "Story, then a symbol drawn from the land, then colour, type and the Adventure Trail across every touchpoint." },
  ],

  // Positions are percentages of the symbol image (x from left, y from top)
  symbolParts: [
    { name: "Sun", text: "Rising above it all: optimism and a new day.", x: 55, y: 33, side: "right" },
    { name: "Leaves", text: "Reaching upward: curiosity and growth.", x: 68, y: 13, side: "right" },
    { name: "Trunk", text: "Connection. Everything is linked and grows.", x: 24, y: 52, side: "left" },
    { name: "Water", text: "Rivers, waterfalls and the flow of a journey.", x: 64, y: 72, side: "right" },
    { name: "Roots", text: "The living root bridges; holding the ground.", x: 34, y: 87, side: "left" },
  ] as const,

  colours: [
    { name: "White", hex: "#FFFFFF", note: "60% · mist and open space" },
    { name: "Forest Green", hex: "#06371D", note: "25% · text and depth" },
    { name: "Marigold", hex: "#F6C358", note: "15% · warmth and highlights" },
    { name: "Olive Green", hex: "#84A453", note: "leaves and nature" },
    { name: "Cerulean Blue", hex: "#0A91C7", note: "rivers and links" },
    { name: "Chocolate Brown", hex: "#63391E", note: "roots, earth and food" },
    { name: "Warm Cream", hex: "#FDF5E6", note: "soft panels and paper" },
  ],

  icons: [
    { name: "Diving", src: `${m}/icon-diving.jpg` },
    { name: "Swimming", src: `${m}/icon-swimming.jpg` },
    { name: "Kayaking", src: `${m}/icon-kayaking.jpg` },
    { name: "Trekking", src: `${m}/icon-trekking.jpg` },
    { name: "Caving", src: `${m}/icon-caving.jpg` },
    { name: "Camping", src: `${m}/icon-camping.jpg` },
    { name: "Cliff Jumping", src: `${m}/icon-cliff-jumping.jpg` },
    { name: "Boating", src: `${m}/icon-boating.jpg` },
  ],

  trailText: "A dotted marigold line inspired by Meghalaya\u2019s winding paths. It links every piece, from the billboards to the last carousel slide.",

  billboards: [
    { src: `${m}/billboard-01.jpg`, line: "…for a story worth telling?" },
    { src: `${m}/billboard-02.jpg`, line: "…to discover the extraordinary?" },
    { src: `${m}/billboard-03.jpg`, line: "…into the unknown?" },
  ],

  brochure: {
    outside: `${m}/brochure-outside.jpg`,
    inside: `${m}/brochure-inside.jpg`,
    text: "An A4 tri-fold that opens into an adventure map.",
  },

  magazine: [
    { src: `${m}/spread-01.jpg`, title: "Contents & Adventure Awaits" },
    { src: `${m}/spread-02.jpg`, title: "Root bridges & Adrenaline" },
    { src: `${m}/spread-03.jpg`, title: "Meghalaya, the opener" },
  ],

  carousel: [
    { src: `${m}/slide-01.jpg`, title: "How far would you go?" },
    { src: `${m}/slide-02.jpg`, title: "Chase the waterfalls" },
    { src: `${m}/slide-03.jpg`, title: "Follow the roots" },
    { src: `${m}/slide-04.jpg`, title: "Enter the unexplored" },
    { src: `${m}/slide-05.jpg`, title: "Go with the flow" },
    { src: `${m}/slide-06.jpg`, title: "Stay a little longer" },
    { src: `${m}/slide-07.jpg`, title: "Your next adventure is waiting" },
  ],
};
