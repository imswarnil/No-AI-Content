"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { IconPlay } from "./icons";

const StoryCanvas = dynamic(() => import("./StoryCanvas"), { ssr: false });

/**
 * Opens the story. Three ways in: this button, "What is this?" on any badge on
 * the page (a cancelable nac:explain event; preventDefault tells the widget we
 * took it, so it does not open a second copy in a new tab), and /?story=1,
 * which is where a badge on somebody else's site sends its reader.
 */
export default function StoryButton() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onExplain = (e: Event) => {
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener("nac:explain", onExplain);
    if (new URLSearchParams(window.location.search).get("story")) setOpen(true);
    return () => window.removeEventListener("nac:explain", onExplain);
  }, []);

  return (
    <>
      <button type="button" className="sw-btn sw-btn-quiet" onClick={() => setOpen(true)}>
        <IconPlay className="sw-icon-sm" /> Watch the story
      </button>
      {open && <StoryCanvas onClose={close} />}
    </>
  );
}
