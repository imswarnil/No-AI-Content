"use client";

import { useSyncExternalStore } from "react";

/**
 * Light or dark. With no choice made the page follows the reader's own setting
 * (the stylesheet does that by itself, with light-dark()). A press on the
 * button in the bar puts the choice on <html data-sw-theme> and remembers it.
 * The key is the one the site has always used, so earlier choices still hold.
 */
export type Theme = "light" | "dark";
export const THEME_KEY = "nac_theme";

const DARK = "(prefers-color-scheme: dark)";

function current(): Theme {
  const chosen = document.documentElement.getAttribute("data-sw-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return matchMedia(DARK).matches ? "dark" : "light";
}

function subscribe(changed: () => void) {
  const attr = new MutationObserver(changed);
  attr.observe(document.documentElement, { attributeFilter: ["data-sw-theme"] });
  const media = matchMedia(DARK);
  media.addEventListener("change", changed);
  return () => {
    attr.disconnect();
    media.removeEventListener("change", changed);
  };
}

/** The theme on screen, or null until the page is running in the browser. */
export function useTheme(): Theme | null {
  return useSyncExternalStore<Theme | null>(subscribe, current, () => null);
}

export function flipTheme() {
  const next: Theme = current() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-sw-theme", next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* private mode: the choice lasts as long as the page */
  }
}
