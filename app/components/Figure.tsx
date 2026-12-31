"use client";

import { useEffect, useRef } from "react";

/**
 * Holds a drawing until it is seen, then lets it draw itself once. Without the
 * script, or with less motion asked for, the finished drawing is just there.
 */
export default function Figure({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen
    el.dataset.draw = "wait";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.draw = "now";
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="nac-figure" aria-hidden>
      {children}
    </div>
  );
}
