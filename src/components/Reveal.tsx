"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Adds .is-in once the block scrolls into view, which starts its CSS animations */
export default function Reveal({ children, className = "", style, threshold = 0.18 }: { children: ReactNode; className?: string; style?: CSSProperties; threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return (
    <div ref={ref} className={`${className} ${inView ? "is-in" : ""}`} style={style}>
      {children}
    </div>
  );
}
