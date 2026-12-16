import { Bodoni_Moda, Pinyon_Script, Anton, Courier_Prime } from "next/font/google";

// Editorial fonts used only on the Styling page
export const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-bodoni", display: "swap" });
export const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
export const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-condensed", display: "swap" });
export const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-type", display: "swap" });

export const stylingFontVars = `${bodoni.variable} ${pinyon.variable} ${anton.variable} ${courier.variable}`;
