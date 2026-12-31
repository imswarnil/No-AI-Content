import type { Metadata } from "next";
import Link from "next/link";
import AskedAddress from "./components/AskedAddress";
import { IconArrowRight, IconCompass, IconFeather, IconScale, IconStamp } from "./components/icons";

export const metadata: Metadata = { title: "Page not found" };

const PLACES = [
  { href: "/badge", name: "Make your badge", line: "Choose a stamp and copy the code.", Icon: IconStamp },
  { href: "/browse", name: "Browse the roll", line: "The sites that show the stamp today.", Icon: IconCompass },
  { href: "/eligibility", name: "The rules", line: "What counts as human-written.", Icon: IconScale },
  { href: "/manifesto", name: "Manifesto", line: "Why the badge exists.", Icon: IconFeather },
];

export default function NotFound() {
  return (
    <div className="sw-wrap sw-lost nac-lost">
      <div className="sw-lost-says">
        <p className="sw-small">404</p>
        <h1 className="sw-h1">There is no page here</h1>
        <p className="sw-lead">The address may have a slip in it, or the page has moved.</p>
        <AskedAddress />
        <p className="sw-btns">
          <Link className="sw-btn sw-btn-ink" href="/">
            Go to the first page
          </Link>
        </p>
      </div>
      <ul className="sw-rows">
        {PLACES.map(({ href, name, line, Icon }) => (
          <li key={href}>
            <Link className="sw-row" href={href}>
              <span className="sw-tile">
                <Icon />
              </span>
              <span className="sw-row-text">
                <strong className="sw-row-name">{name}</strong>
                <span className="sw-row-line">{line}</span>
              </span>
              <span className="sw-row-end">
                <IconArrowRight className="sw-icon-sm" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
