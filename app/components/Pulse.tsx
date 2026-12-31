"use client";

import { useEffect, useState } from "react";

type Stats = { visits: number; agree: number; disagree: number };

/**
 * Two true numbers: how often this page was visited, and what people answered.
 * One visit per browser session (sessionStorage), one vote per browser
 * (localStorage), so there are no cookies and no accounts. Nothing is shown
 * that the server did not send.
 */
export default function Pulse() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [voted, setVoted] = useState<"agree" | "disagree" | "">("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setVoted((localStorage.getItem("nac_vote") as "agree" | "disagree") || "");
    const seen = sessionStorage.getItem("nac_visited");
    const req = seen
      ? fetch("/api/pulse")
      : fetch("/api/pulse", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event: "visit" }),
        });
    if (!seen) sessionStorage.setItem("nac_visited", "1");
    req
      .then((r) => r.json())
      .then((j) => j.ok && setStats(j.stats))
      .catch(() => {});
  }, []);

  async function vote(choice: "agree" | "disagree") {
    if (voted || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch("/api/pulse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: choice }),
      });
      const j = await res.json();
      if (!j.ok) throw new Error();
      setStats(j.stats);
      setVoted(choice);
      localStorage.setItem("nac_vote", choice);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const total = stats ? stats.agree + stats.disagree : 0;
  const yes = total > 0 ? Math.round((stats!.agree / total) * 100) : 0;
  const answers = `${total.toLocaleString("en")} ${total === 1 ? "answer" : "answers"}`;

  return (
    <div className="sw-stack sw-stack-4">
      <h2 className="sw-h2">Does the web need more human writing?</h2>
      {voted && total > 0 ? (
        <div className="sw-meter" role="status">
          <div className="sw-meter-top">
            <span className="sw-meter-name">{yes}% said yes</span>
            <span className="sw-meter-says">
              {answers}, yours was {voted === "agree" ? "yes" : "no"}
            </span>
          </div>
          <div className="sw-meter-bar" style={{ "--sw-at": `${yes}%` } as React.CSSProperties} />
        </div>
      ) : voted ? (
        <p className="sw-quiet">You answered {voted === "agree" ? "yes" : "no"}. Thank you.</p>
      ) : (
        <div className="sw-btns">
          <button type="button" className="sw-btn" onClick={() => vote("agree")} disabled={busy}>
            Yes, it does
          </button>
          <button type="button" className="sw-btn" onClick={() => vote("disagree")} disabled={busy}>
            Not really
          </button>
          {total > 0 && <span className="sw-small">{answers} so far</span>}
        </div>
      )}
      {failed && (
        <p className="sw-help" role="alert">
          Your answer was not saved. Please try again in a moment.
        </p>
      )}
      <p className="sw-small nac-visits">
        {stats && stats.visits > 0
          ? `${stats.visits.toLocaleString("en")} ${stats.visits === 1 ? "visit" : "visits"} to this page so far, counted without cookies.`
          : "Counted without cookies or accounts."}
      </p>
    </div>
  );
}
