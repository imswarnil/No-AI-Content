"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  IconSun,
  IconMoon,
  IconGithub,
  IconX,
  IconMenu,
  IconFeather,
  IconCompass,
  IconScale,
  IconStamp,
} from "./icons";
import { SealMark, REPO } from "./SealMark";
import { flipTheme, useTheme } from "./theme";

const PLACES = [
  { href: "/badge", label: "Badge", Icon: IconStamp },
  { href: "/browse", label: "Browse", Icon: IconCompass },
  { href: "/eligibility", label: "Rules", Icon: IconScale },
  { href: "/manifesto", label: "Manifesto", Icon: IconFeather },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  // The phone's menu is a <details>, so it opens with no script. The script
  // closes it: on a new page, on Escape, and on a press outside it.
  useEffect(() => {
    menu.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    };
    const onPress = (e: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(e.target as Node)) menu.current.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, []);

  const places = PLACES.map(({ href, label, Icon }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      <Icon className="sw-icon-sm" />
      {label}
    </Link>
  ));

  return (
    <header className="sw-bar">
      <div className="sw-wrap sw-bar-in">
        <Link className="sw-mark" href="/" aria-label="NAC, No AI Content: first page">
          <SealMark />
          <span className="sw-mark-word">NAC</span>
          <span className="sw-mark-of">No AI Content</span>
        </Link>

        <nav className="sw-nav" aria-label="Main">
          {places}
        </nav>

        <div className="sw-bar-end">
          <ThemeButton />
          <a className="sw-bar-btn" href={REPO} target="_blank" rel="noopener noreferrer" aria-label="NAC on GitHub">
            <IconGithub />
          </a>
          <details className="sw-menu sw-menu-end sw-bar-menu" ref={menu}>
            <summary className="sw-bar-btn" aria-label="Menu">
              <IconMenu />
              <IconX />
            </summary>
            <nav className="sw-menu-panel" aria-label="Menu">
              {places}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

function ThemeButton() {
  const dark = useTheme() === "dark";
  return (
    <button
      type="button"
      className="sw-bar-btn"
      onClick={flipTheme}
      aria-label={dark ? "Switch to light" : "Switch to dark"}
      title={dark ? "Switch to light" : "Switch to dark"}
    >
      {dark ? <IconSun /> : <IconMoon />}
    </button>
  );
}
