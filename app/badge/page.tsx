"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Platforms from "../components/Platforms";
import Snippet from "../components/Snippet";
import WidgetPreview from "../components/WidgetPreview";
import { useTheme, type Theme } from "../components/theme";
import { PRESETS, PUBLIC_ORIGIN, STYLES, escapeAttr, type Style } from "@/lib/badge";
import { CATEGORIES, REGIONS } from "@/lib/taxonomy";

export default function BadgePage() {
  const pageTheme = useTheme();
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState(PRESETS[0]);
  const [theme, setTheme] = useState<Theme>("light");
  const [style, setStyle] = useState<Style>("stamp");
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    // Arriving from a style on the home page: start from that one.
    const wanted = new URLSearchParams(window.location.search).get("style");
    if (wanted && STYLES.some((s) => s.key === wanted)) setStyle(wanted as Style);
  }, []);

  const embedCode = useMemo(() => {
    const attrs = [
      `src="${PUBLIC_ORIGIN}/widget.js"`,
      author ? `data-author="${escapeAttr(author)}"` : "",
      `data-message="${escapeAttr(message)}"`,
      `data-style="${style}"`,
      `data-theme="${theme}"`,
      region ? `data-region="${escapeAttr(region)}"` : "",
      category ? `data-category="${escapeAttr(category)}"` : "",
      "async",
    ]
      .filter(Boolean)
      .join("\n  ");
    return `<script\n  ${attrs}\n></script>`;
  }, [author, message, style, theme, region, category]);

  return (
    <div className="sw-wrap">
      <header className="sw-hero">
        <h1 className="sw-hero-title">Make your badge</h1>
        <p className="sw-hero-line">
          Choose, copy, paste. Nothing is stored until the badge is on your own site.
        </p>
      </header>

      <div className="nac-make">
        <section className="nac-make-style">
          <fieldset className="sw-form-group">
            <legend className="nac-step">
              <span className="nac-step-num">1</span> Choose a style
            </legend>
            <div className="nac-picks">
              {STYLES.map((s) => (
                <label className="nac-pick" key={s.key}>
                  <input
                    type="radio"
                    name="nac-style"
                    value={s.key}
                    checked={style === s.key}
                    onChange={() => setStyle(s.key)}
                  />
                  <span>
                    <strong>{s.name}</strong>
                    <small>{s.blurb}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="nac-make-see" aria-label="Preview">
          <div className="nac-make-stick">
            <div className="nac-stage nac-stage-lg" data-sw-theme={theme}>
              <WidgetPreview
                style={style}
                theme={pageTheme && theme}
                author={author}
                message={message}
              />
            </div>
            <div className="sw-cluster sw-between">
              <p className="sw-small">This is the real badge, as it will look on your site.</p>
              <fieldset className="nac-bare">
                <legend className="sw-sr">The page it stands on</legend>
                <div className="sw-choice">
                  {(["light", "dark"] as const).map((t) => (
                    <label key={t}>
                      <input
                        type="radio"
                        name="nac-badge-theme"
                        value={t}
                        checked={theme === t}
                        onChange={() => setTheme(t)}
                      />
                      <span>{t === "light" ? "Light" : "Dark"}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>
        </section>

        <section className="nac-make-rest sw-stack sw-stack-7">
          <fieldset className="sw-form-group">
            <legend className="nac-step">
              <span className="nac-step-num">2</span> Make it yours
              <small>All of this can be left as it is.</small>
            </legend>
            <div className="sw-form sw-form-wide">
              <div className="sw-field">
                <label className="sw-label" htmlFor="nac-author">
                  Your name or your site&apos;s
                </label>
                <input
                  className="sw-input"
                  id="nac-author"
                  value={author}
                  maxLength={120}
                  autoComplete="name"
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Jane Doe"
                />
              </div>
              <div className="sw-form-row">
                <div className="sw-field">
                  <label className="sw-label" htmlFor="nac-category">
                    What you write about
                  </label>
                  <input
                    className="sw-input"
                    id="nac-category"
                    value={category}
                    maxLength={60}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Travel"
                    list="nac-categories"
                  />
                  <datalist id="nac-categories">
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
                <div className="sw-field">
                  <label className="sw-label" htmlFor="nac-region">
                    Where you write from
                  </label>
                  <input
                    className="sw-input"
                    id="nac-region"
                    value={region}
                    maxLength={60}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="India"
                    list="nac-regions"
                  />
                  <datalist id="nac-regions">
                    {REGIONS.map((r) => (
                      <option key={r} value={r} />
                    ))}
                  </datalist>
                </div>
              </div>
              <p className="sw-help">
                Readers can filter <Link className="sw-link" href="/browse">the roll</Link> by these two.
              </p>
              <div className="sw-field">
                <label className="sw-label" htmlFor="nac-preset">
                  What it says
                </label>
                <select
                  className="sw-input"
                  id="nac-preset"
                  aria-describedby="nac-message-help"
                  value={PRESETS.includes(message) ? message : ""}
                  onChange={(e) => setMessage(e.target.value)}
                >
                  {PRESETS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                  <option value="">Your own words</option>
                </select>
                {!PRESETS.includes(message) && (
                  <textarea
                    className="sw-input"
                    rows={3}
                    value={message}
                    maxLength={300}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-label="Your own words"
                  />
                )}
                <p className="sw-help" id="nac-message-help">
                  The banner style shows this line. The others carry it in the code only.
                </p>
              </div>
            </div>
          </fieldset>

          <section id="install">
            <h2 className="nac-step nac-step-ruled">
              <span className="nac-step-num">3</span> Copy the code
            </h2>
            <Snippet name="Your badge" code={embedCode} copyLabel="Copy the code" download="nac-badge-snippet.txt" />
          </section>

          <section>
            <h2 className="nac-step nac-step-ruled">
              <span className="nac-step-num">4</span> Paste it on your site
            </h2>
            <Platforms />
            <p className="sw-note sw-note-soft nac-note">
              <span>
                Your site joins <Link href="/browse">the roll</Link> the first time the badge loads.
                NAC checks your front page about once a day. Take the badge away and the site leaves
                the roll within about a week.
              </span>
            </p>
          </section>
        </section>
      </div>
    </div>
  );
}
