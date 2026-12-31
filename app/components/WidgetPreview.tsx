"use client";

import { useEffect, useRef } from "react";
import type { Style } from "@/lib/badge";

/* widget.js adds its one <style> the first time it runs and colours it for the
   theme of that badge. When a preview changes theme, the old one has to go so
   the next badge brings its own. Real embeds never change theme. */
let lastTheme = "";

/** Renders the real widget.js into an isolated node, from this page's origin. */
export default function WidgetPreview({
  style,
  theme,
  author = "",
  message,
  size,
}: {
  style: Style;
  theme: string | null;
  author?: string;
  message: string;
  size?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host || !theme) return;
    if (lastTheme !== theme) document.getElementById("nac-anim")?.remove();
    lastTheme = theme;
    host.innerHTML = "";
    const s = document.createElement("script");
    s.src = `${window.location.origin}/widget.js`;
    if (author) s.setAttribute("data-author", author);
    s.setAttribute("data-message", message);
    s.setAttribute("data-style", style);
    s.setAttribute("data-theme", theme);
    if (size) s.setAttribute("data-size", String(size));
    host.appendChild(s);
  }, [style, theme, author, message, size]);
  return <div ref={ref} className="nac-widget" />;
}
