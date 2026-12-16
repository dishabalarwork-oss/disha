import localFont from "next/font/local";

// Font files are kept in src/fonts so the build never has to download them.

// Editorial fonts used only on the Styling page
export const bodoni = localFont({
  src: [
    { path: "../../../fonts/bodoni-moda-400-900-italic.woff2", weight: "400 900", style: "italic" },
    { path: "../../../fonts/bodoni-moda-400-900-normal.woff2", weight: "400 900", style: "normal" },
  ],
  variable: "--font-bodoni",
  display: "swap",
});
export const pinyon = localFont({
  src: [
    { path: "../../../fonts/pinyon-script-400-normal.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-script",
  display: "swap",
});
export const anton = localFont({
  src: [
    { path: "../../../fonts/anton-400-normal.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-condensed",
  display: "swap",
});
export const courier = localFont({
  src: [
    { path: "../../../fonts/courier-prime-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../../../fonts/courier-prime-700-italic.woff2", weight: "700", style: "italic" },
    { path: "../../../fonts/courier-prime-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../../fonts/courier-prime-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-type",
  display: "swap",
});

export const stylingFontVars = `${bodoni.variable} ${pinyon.variable} ${anton.variable} ${courier.variable}`;
