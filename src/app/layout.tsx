import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import GSAPManager from "@/components/GSAPManager";

const instrumentSerif = localFont({
  src: [
    { path: "../fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/instrument-serif-400-normal.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const manrope = localFont({
  src: [
    { path: "../fonts/manrope-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/manrope-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/manrope-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/plex-mono-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/plex-mono-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Disha Balar — Communication Designer",
  description: "A communication designer who understands how creative work grows a brand.",
  openGraph: {
    title: "Disha Balar — Communication Designer",
    description: "A communication designer who understands how creative work grows a brand.",
    url: "https://dishabalar.com",
    siteName: "Disha Balar",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${instrumentSerif.variable} ${manrope.variable} ${plexMono.variable} font-body text-ink antialiased`}
      >
        <GSAPManager />
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
