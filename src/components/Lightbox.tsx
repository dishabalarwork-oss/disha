"use client";

import { useEffect } from "react";

// ---------------------------------------------------------------------------
// Lightbox
// ---------------------------------------------------------------------------

export type LightboxItem = { src: string; label: string };
export type LightboxState = { images: LightboxItem[]; index: number } | null;

export default function Lightbox({ state, onClose, onMove }: { state: LightboxState; onClose: () => void; onMove: (d: number) => void }) {
  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, onClose, onMove]);

  if (!state) return null;
  const item = state.images[state.index];
  const many = state.images.length > 1;
  return (
    <div
      className="fixed inset-0 z-[200] bg-[#1a0e12]/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
      onClick={onClose}
      data-lenis-prevent
      role="dialog"
      aria-label={item.label}
    >
      <figure className="no-reveal relative max-h-full max-w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.label} className="max-h-[78vh] max-w-[88vw] object-contain rounded-lg shadow-2xl" />
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/80 text-center">
          {item.label}
          {many && <span className="text-ivory/50"> · {state.index + 1} / {state.images.length}</span>}
        </figcaption>
        {many && (
          <>
            <button aria-label="Previous" onClick={() => onMove(-1)} className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ivory/90 text-ink text-lg hover:bg-ivory">
              ←
            </button>
            <button aria-label="Next" onClick={() => onMove(1)} className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ivory/90 text-ink text-lg hover:bg-ivory">
              →
            </button>
          </>
        )}
      </figure>
      <button aria-label="Close" onClick={onClose} className="absolute top-5 right-5 w-11 h-11 rounded-full bg-ivory/90 text-ink text-xl hover:bg-ivory">
        ×
      </button>
    </div>
  );
}

