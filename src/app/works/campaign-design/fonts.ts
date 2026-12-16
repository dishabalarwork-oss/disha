import { Poppins } from "next/font/google";
import { bodoni } from "../styling/fonts";

// Meghalaya brand type: Poppins for everything, an italic serif (Bodoni, standing in
// for Didot Italic) for the campaign question and short accents.
export const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const campaignFontVars = `${poppins.variable} ${bodoni.variable}`;
