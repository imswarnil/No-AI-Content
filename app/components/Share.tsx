"use client";

import { useEffect, useState } from "react";
import {
  BrandX,
  BrandBluesky,
  BrandThreads,
  BrandMastodon,
  BrandLinkedIn,
  BrandFacebook,
  BrandReddit,
  BrandHN,
  BrandWhatsApp,
  BrandTelegram,
  BrandPinterest,
  IconMail,
  IconCopy,
  IconCheck,
  IconDownload,
  IconShare,
} from "./icons";
import { useCopy } from "./useCopy";

const TEXT =
  "I stand with human-written blogs. NAC is a free, open-source stamp that says a human is behind the words —";

/**
 * Twelve places to share NAC. Each opens a composer with the words filled in;
 * nothing here talks to any platform's API, so there's nothing to configure.
 */
export default function Share() {
  const [url, setUrl] = useState("https://nac.imswarnil.com");
  const { state, copy } = useCopy();
  const [canNative, setCanNative] = useState(false);

  useEffect(() => {
    setUrl(window.location.origin);
    setCanNative(typeof navigator !== "undefined" && !!navigator.share);
  }, []);

  const eu = encodeURIComponent(url);
  const et = encodeURIComponent(TEXT);
  const both = encodeURIComponent(`${TEXT} ${url}`);

  type Target = { key: string; label: string; Glyph: (p: { className?: string }) => JSX.Element; href: string };

  const targets: Target[] = [
    { key: "x", label: "X", Glyph: BrandX, href: `https://twitter.com/intent/tweet?text=${et}&url=${eu}` },
    { key: "bluesky", label: "Bluesky", Glyph: BrandBluesky, href: `https://bsky.app/intent/compose?text=${both}` },
    { key: "threads", label: "Threads", Glyph: BrandThreads, href: `https://www.threads.net/intent/post?text=${both}` },
    { key: "mastodon", label: "Mastodon", Glyph: BrandMastodon, href: `https://mastodonshare.com/?text=${et}&url=${eu}` },
    { key: "linkedin", label: "LinkedIn", Glyph: BrandLinkedIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${eu}` },
    { key: "facebook", label: "Facebook", Glyph: BrandFacebook, href: `https://www.facebook.com/sharer/sharer.php?u=${eu}` },
    { key: "reddit", label: "Reddit", Glyph: BrandReddit, href: `https://www.reddit.com/submit?url=${eu}&title=${et}` },
    { key: "hn", label: "Hacker News", Glyph: BrandHN, href: `https://news.ycombinator.com/submitlink?u=${eu}&t=${encodeURIComponent("NAC — a stamp for human-written blogs")}` },
    { key: "whatsapp", label: "WhatsApp", Glyph: BrandWhatsApp, href: `https://wa.me/?text=${both}` },
    { key: "telegram", label: "Telegram", Glyph: BrandTelegram, href: `https://t.me/share/url?url=${eu}&text=${et}` },
    { key: "pinterest", label: "Pinterest", Glyph: BrandPinterest, href: `https://pinterest.com/pin/create/button/?url=${eu}&media=${encodeURIComponent(url + "/logo.svg")}&description=${et}` },
    { key: "email", label: "email", Glyph: IconMail, href: `mailto:?subject=${encodeURIComponent("A stamp for human-written blogs")}&body=${both}` },
  ];

  async function nativeShare() {
    try {
      await navigator.share({ title: "NAC — No AI Content", text: TEXT, url });
    } catch {
      /* closed without sharing */
    }
  }

  return (
    <div className="sw-stack sw-stack-4">
      <h2 className="sw-h2">Tell another writer</h2>
      <p className="sw-quiet">The stamp only works when readers know what it means.</p>
      <div className="sw-share">
        {targets.map(({ key, label, Glyph, href }) => (
          <a
            key={key}
            className="sw-btn sw-btn-icon"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${label}`}
            title={label}
          >
            <Glyph className="sw-icon-sm" />
          </a>
        ))}
      </div>
      <div className="sw-btns">
        <button type="button" className="sw-btn" onClick={() => copy(`${TEXT} ${url}`)}>
          {state === "copied" ? <IconCheck className="sw-icon-sm" /> : <IconCopy className="sw-icon-sm" />}
          {state === "copied" ? "Copied" : "Copy the link"}
        </button>
        <a className="sw-btn" href="/logo.svg" download="nac-no-ai-content.svg">
          <IconDownload className="sw-icon-sm" /> Save the logo
        </a>
        {canNative && (
          <button type="button" className="sw-btn" onClick={nativeShare}>
            <IconShare className="sw-icon-sm" /> More places
          </button>
        )}
      </div>
      <p className={state === "failed" ? "sw-help" : "sw-sr"} role="status">
        {state === "copied" && "The link is copied."}
        {state === "failed" && "The browser did not allow copying."}
      </p>
    </div>
  );
}
