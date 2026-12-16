import localFont from "next/font/local";

// Font files are kept in src/fonts so the build never has to download them.

// The website's own type: Cormorant Garamond for headings, DM Sans for reading,
// Homemade Apple for the handwriting on the postcard.
const cormorant = localFont({
  src: [
    { path: "../../../fonts/cormorant-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../../../fonts/cormorant-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../../../fonts/cormorant-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../fonts/cormorant-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});
const dmSans = localFont({
  src: [
    { path: "../../../fonts/dm-sans-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../../fonts/dm-sans-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../fonts/dm-sans-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-dmsans",
  display: "swap",
});
const hand = localFont({
  src: [
    { path: "../../../fonts/homemade-apple-400-normal.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-hand",
  display: "swap",
});

export const dishoomFontVars = `${cormorant.variable} ${dmSans.variable} ${hand.variable}`;
