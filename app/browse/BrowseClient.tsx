"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { IconExternal, IconSearch, IconX, IconGrid, IconList, IconStamp } from "../components/icons";

type View = "grid" | "list";

export type DirSite = {
  domain: string;
  author: string | null;
  region: string | null;
  category: string | null;
  title: string | null;
  description: string | null;
  first_seen: string;
};

function since(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "short", timeZone: "UTC" });
}

function parseList(s: string): Set<string> {
  return new Set(s.split(",").map((x) => x.trim()).filter(Boolean));
}

/** The values sites use, most used first. Anything chosen stays, so it can be taken off again. */
function countValues(values: (string | null)[], chosen: Set<string>): [string, number][] {
  const m = new Map<string, number>(Array.from(chosen, (c) => [c, 0]));
  for (const v of values) if (v) m.set(v, (m.get(v) || 0) + 1);
  return Array.from(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function Tags({
  title,
  items,
  chosen,
  onToggle,
}: {
  title: string;
  items: [string, number][];
  chosen: Set<string>;
  onToggle: (value: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className="nac-tags" role="group" aria-label={title}>
      <span className="sw-small" aria-hidden>
        {title}
      </span>
      {items.map(([value, n]) => (
        <button
          key={value}
          type="button"
          className="sw-tag nac-tag"
          aria-pressed={chosen.has(value)}
          onClick={() => onToggle(value)}
        >
          {value} <span className="sw-num">{n}</span>
        </button>
      ))}
    </div>
  );
}

/** The first letter of the name. Nothing is asked of another server for it. */
function Letter({ site: s }: { site: DirSite }) {
  return (
    <span className="sw-tile nac-letter" aria-hidden>
      {(s.title || s.domain).slice(0, 1).toUpperCase()}
    </span>
  );
}

/**
 * Search, two rows of tags, and the sites as a grid or a list. Tags are "or"
 * within a row and "and" between the rows. What is chosen is kept in the
 * address (?q=&category=a,b&region=x), so a view can be shared.
 */
export default function BrowseClient({
  sites,
  initialRegions,
  initialCategories,
  initialQuery,
}: {
  sites: DirSite[];
  initialRegions: string;
  initialCategories: string;
  initialQuery: string;
}) {
  const [q, setQ] = useState(initialQuery);
  const [cats, setCats] = useState<Set<string>>(() => parseList(initialCategories));
  const [regs, setRegs] = useState<Set<string>>(() => parseList(initialRegions));

  // Remembered by this browser only.
  const [view, setView] = useState<View>("grid");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("nac_browse_view");
      if (saved === "grid" || saved === "list") setView(saved);
    } catch {}
  }, []);
  function changeView(v: View) {
    setView(v);
    try {
      localStorage.setItem("nac_browse_view", v);
    } catch {}
  }

  const catCounts = useMemo(() => countValues(sites.map((s) => s.category), cats), [sites, cats]);
  const regCounts = useMemo(() => countValues(sites.map((s) => s.region), regs), [sites, regs]);

  function apply(nq: string, nc: Set<string>, nr: Set<string>) {
    setQ(nq);
    setCats(nc);
    setRegs(nr);
    const p = new URLSearchParams();
    if (nq) p.set("q", nq);
    if (nc.size) p.set("category", Array.from(nc).join(","));
    if (nr.size) p.set("region", Array.from(nr).join(","));
    const s = p.toString();
    window.history.replaceState(null, "", s ? `/browse?${s}` : "/browse");
  }

  function toggled(set: Set<string>, value: string): Set<string> {
    const next = new Set(set);
    if (!next.delete(value)) next.add(value);
    return next;
  }

  const clearAll = () => apply("", new Set(), new Set());

  const needle = q.trim().toLowerCase();
  const filtered = sites.filter(
    (s) =>
      (cats.size === 0 || (s.category != null && cats.has(s.category))) &&
      (regs.size === 0 || (s.region != null && regs.has(s.region))) &&
      (!needle ||
        [s.domain, s.title, s.description, s.author, s.category, s.region].some((v) =>
          (v || "").toLowerCase().includes(needle),
        )),
  );

  const hasFilters = needle !== "" || cats.size > 0 || regs.size > 0;

  if (sites.length === 0) {
    return (
      <div className="sw-empty">
        <span className="sw-tile sw-tile-lg">
          <IconStamp />
        </span>
        <h2 className="sw-empty-title">No sites yet</h2>
        <p className="sw-empty-line">
          A site appears here the first time its badge loads. <Link className="sw-link" href="/badge">Make one</Link> and
          yours is the first.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="The roll" className="sw-stack">
      <div className="nac-find">
        <label className="sw-input-with">
          <IconSearch />
          <input
            className="sw-input"
            type="search"
            value={q}
            onChange={(e) => apply(e.target.value, cats, regs)}
            placeholder="A name, a site, a subject"
            aria-label="Search the sites"
          />
        </label>
        <fieldset className="nac-bare">
          <legend className="sw-sr">Show as</legend>
          <div className="sw-choice">
            {(
              [
                ["grid", "Grid", IconGrid],
                ["list", "List", IconList],
              ] as const
            ).map(([v, label, Icon]) => (
              <label key={v}>
                <input type="radio" name="nac-view" checked={view === v} onChange={() => changeView(v)} />
                <span>
                  <Icon className="sw-icon-sm" /> {label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="sw-stack sw-stack-2">
        <Tags title="Subject" items={catCounts} chosen={cats} onToggle={(v) => apply(q, toggled(cats, v), regs)} />
        <Tags title="Place" items={regCounts} chosen={regs} onToggle={(v) => apply(q, cats, toggled(regs, v))} />
      </div>

      <div className="sw-cluster sw-between nac-count">
        <p className="sw-small" role="status">
          {hasFilters
            ? `${filtered.length} of ${sites.length} ${sites.length === 1 ? "site" : "sites"}`
            : `${sites.length} ${sites.length === 1 ? "site" : "sites"}`}
        </p>
        {hasFilters && (
          <button type="button" className="sw-btn sw-btn-quiet sw-btn-sm" onClick={clearAll}>
            <IconX className="sw-icon-xs" /> Clear the search
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="sw-empty">
          <h2 className="sw-empty-title">Nothing matches that</h2>
          <p className="sw-empty-line">Try fewer words, or take a tag off.</p>
        </div>
      ) : view === "grid" ? (
        <ul className="sw-grid-3 nac-sites">
          {filtered.map((s) => (
            <li key={s.domain}>
              <a className="sw-card nac-site" href={`https://${s.domain}`} target="_blank" rel="noopener noreferrer">
                <span className="sw-cluster sw-between">
                  <Letter site={s} />
                  <IconExternal className="sw-icon-sm" />
                </span>
                <span>
                  <strong className="sw-card-name">{s.title || s.domain}</strong>
                  {s.description && <span className="sw-card-line">{s.description}</span>}
                </span>
                <Notes site={s} />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="sw-rows">
          {filtered.map((s) => (
            <li key={s.domain}>
              <a className="sw-row" href={`https://${s.domain}`} target="_blank" rel="noopener noreferrer">
                <Letter site={s} />
                <span className="sw-row-text">
                  <strong className="sw-row-name">{s.title || s.domain}</strong>
                  {s.description && <span className="sw-row-line">{s.description}</span>}
                  <Notes site={s} />
                </span>
                <span className="sw-row-end">
                  <IconExternal className="sw-icon-sm" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Small print: where it is, who writes it, about what, from where, since when. */
function Notes({ site: s }: { site: DirSite }) {
  return (
    <span className="sw-row-notes nac-notes">
      {[s.title && s.domain, s.author, s.category, s.region, `Since ${since(s.first_seen)}`]
        .filter(Boolean)
        .map((note, i) => (
          <span key={i}>{note}</span>
        ))}
    </span>
  );
}
