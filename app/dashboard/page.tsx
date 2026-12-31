"use client";

import { useEffect, useState } from "react";
import { IconCheck, IconX, IconAlert } from "../components/icons";

type Site = {
  domain: string;
  author: string | null;
  message: string | null;
  has_widget: boolean | null;
  check_at: string | null;
  first_seen: string;
  last_seen: string;
  hits: string;
};

/** Mirrors isWidgetPresent in lib/db.ts (client component can't import it). */
function listedInDirectory(s: Site): boolean {
  if (s.has_widget !== false) return true;
  return Date.now() - new Date(s.last_seen).getTime() < 7 * 24 * 3600 * 1000;
}

export default function Dashboard() {
  const [token, setToken] = useState("");
  const [data, setData] = useState<{ count: number; totalHits: number; sites: Site[] } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Remember the token locally so you don't retype it each visit.
  useEffect(() => {
    const saved = localStorage.getItem("nac_admin_token");
    if (saved) {
      setToken(saved);
      load(saved);
    }
  }, []);

  async function load(t: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/sites?token=${encodeURIComponent(t)}`);
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Failed to load");
      setData(json);
      localStorage.setItem("nac_admin_token", t);
    } catch (e: any) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sw-wrap">
      <header className="sw-hero">
        <h1 className="sw-hero-title">Usage dashboard</h1>
        <p className="sw-hero-line">For whoever runs this copy of NAC: every site that has loaded the badge.</p>
      </header>

      <form
        className="sw-form"
        onSubmit={(e) => {
          e.preventDefault();
          load(token);
        }}
      >
        <div className="sw-field">
          <label className="sw-label" htmlFor="nac-token">
            Admin token
          </label>
          <div className="sw-ask">
            <input
              className="sw-input"
              id="nac-token"
              type="password"
              autoComplete="current-password"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              aria-invalid={error ? true : undefined}
              aria-describedby="nac-token-help"
            />
            <button type="submit" className="sw-btn sw-btn-ink" disabled={loading}>
              {loading ? "Opening" : "Open"}
            </button>
          </div>
          {error && (
            <p className="sw-error" role="alert">
              <IconAlert />
              {error === "unauthorized" ? "That token is not right." : `The list did not load: ${error}.`}
            </p>
          )}
          <p className="sw-help" id="nac-token-help">
            The ADMIN_TOKEN set on the server. This browser remembers it.
          </p>
        </div>
      </form>

      {data && (
        <>
          <dl className="sw-stats sw-stats-ruled nac-stats">
            <Stat label="Sites with the badge" n={data.count} />
            <Stat label="Badge loads" n={data.totalHits} />
            <Stat label="Seen in the last 7 days" n={data.sites.filter((s) => isRecent(s.last_seen)).length} />
          </dl>

          <section>
            <div className="sw-head">
              <h2 className="sw-head-title">Sites</h2>
            </div>
            {data.sites.length === 0 ? (
              <p className="sw-quiet">No site has loaded the badge yet.</p>
            ) : (
              <div className="sw-table" tabIndex={0} role="region" aria-label="Sites">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Site</th>
                      <th scope="col">Author</th>
                      <th scope="col">On the roll</th>
                      <th scope="col" className="sw-num">
                        Loads
                      </th>
                      <th scope="col">First seen</th>
                      <th scope="col">Last seen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.sites.map((s) => {
                      const listed = listedInDirectory(s);
                      return (
                        <tr key={s.domain}>
                          <th scope="row">
                            <a className="sw-link" href={`https://${s.domain}`} target="_blank" rel="noreferrer">
                              {s.domain}
                            </a>
                          </th>
                          <td>{s.author || <span className="sw-quiet">Not given</span>}</td>
                          <td
                            title={
                              !listed
                                ? "Not on its front page, and not loaded in the last 7 days"
                                : s.has_widget
                                  ? "Found on its front page"
                                  : "Not checked yet, or loaded in the last 7 days"
                            }
                          >
                            <span className="nac-flag">
                              {listed ? <IconCheck className="sw-icon-sm" /> : <IconX className="sw-icon-sm" />}
                              {listed ? "Listed" : "Hidden"}
                            </span>
                          </td>
                          <td className="sw-num">{Number(s.hits).toLocaleString("en")}</td>
                          <td className="nac-date">{fmt(s.first_seen)}</td>
                          <td className="nac-date">{fmt(s.last_seen)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function Stat({ label, n }: { label: string; n: number }) {
  return (
    <div className="sw-stat">
      <dt className="sw-stat-label">{label}</dt>
      <dd className="sw-stat-num">{n.toLocaleString("en")}</dd>
    </div>
  );
}

function fmt(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" });
}

function isRecent(iso: string) {
  return Date.now() - new Date(iso).getTime() < 7 * 24 * 60 * 60 * 1000;
}
