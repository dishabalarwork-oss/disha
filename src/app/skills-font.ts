import localFont from "next/font/local";

// Font files are kept in src/fonts so the build never has to download them.

// Heavy retro face for the rolling letter drums on the home page
export const drumFont = localFont({
  src: [
    { path: "../fonts/archivo-black-400-normal.woff2", weight: "400", style: "normal" },
  ],
  display: "swap",
});
