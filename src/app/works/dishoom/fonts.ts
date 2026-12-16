import { Cormorant_Garamond, DM_Sans, Homemade_Apple } from "next/font/google";

// The website's own type: Cormorant Garamond for headings, DM Sans for reading,
// Homemade Apple for the handwriting on the postcard.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-dmsans", display: "swap" });
const hand = Homemade_Apple({ subsets: ["latin"], weight: "400", variable: "--font-hand", display: "swap" });

export const dishoomFontVars = `${cormorant.variable} ${dmSans.variable} ${hand.variable}`;
