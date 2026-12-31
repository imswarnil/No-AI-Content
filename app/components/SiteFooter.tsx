import Link from "next/link";
import { SealMark, REPO } from "./SealMark";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Use it",
    links: [
      { href: "/badge", label: "Make your badge" },
      { href: "/#styles", label: "The nine styles" },
      { href: "/browse", label: "Browse the roll" },
    ],
  },
  {
    title: "The project",
    links: [
      { href: "/eligibility", label: "What counts as human" },
      { href: "/manifesto", label: "Manifesto" },
    ],
  },
  {
    title: "Open source",
    links: [
      { href: REPO, label: "Source on GitHub" },
      { href: `${REPO}/blob/main/LICENSE`, label: "MIT licence" },
      { href: "/dashboard", label: "Usage dashboard" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="sw-foot">
      <div className="sw-wrap">
        <div className="nac-foot">
          <div className="sw-stack sw-stack-3">
            <Link className="sw-mark sw-mark-sm" href="/">
              <SealMark />
              <span className="sw-mark-word">NAC</span>
              <span className="sw-mark-of">No AI Content</span>
            </Link>
            <p>
              A badge for people who still write their own words. It records the site it is on, and
              nothing about the people who read it.
            </p>
          </div>
          <div className="sw-foot-grid">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="sw-foot-title">{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href}>{l.label}</Link>
                      ) : (
                        <a href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="sw-foot-end">
          <span>© {new Date().getFullYear()} NAC. MIT licensed.</span>
          <a href="https://imswarnil.com" target="_blank" rel="noopener noreferrer">
            Made by Swarnil
          </a>
        </div>
      </div>
    </footer>
  );
}
