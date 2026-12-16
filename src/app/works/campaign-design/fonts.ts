import localFont from "next/font/local";

// Font files are kept in src/fonts so the build never has to download them.
import { bodoni } from "../styling/fonts";

// Meghalaya brand type: Poppins for everything, an italic serif (Bodoni, standing in
// for Didot Italic) for the campaign question and short accents.
export const poppins = localFont({
  src: [
    { path: "../../../fonts/poppins-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../../fonts/poppins-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../fonts/poppins-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../../fonts/poppins-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../../fonts/poppins-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const campaignFontVars = `${poppins.variable} ${bodoni.variable}`;
