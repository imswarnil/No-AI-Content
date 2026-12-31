"use client";

import { IconCheck, IconCopy, IconDownload } from "./icons";
import { useCopy } from "./useCopy";

/** Tints the tag, its attributes and their values. The text itself is untouched. */
function tint(code: string) {
  return code.split(/(<\/?script|\/?>|[\w-]+(?==")|"[^"]*")/g).map((piece, i) => {
    if (!piece) return null;
    const c = piece.startsWith('"')
      ? "t-s"
      : /^<\/?script$/.test(piece)
        ? "t-k"
        : /^\/?>$/.test(piece)
          ? "t-p"
          : i % 2
            ? "t-v"
            : undefined;
    return (
      <span key={i} className={c}>
        {piece}
      </span>
    );
  });
}

/**
 * The code to paste, in a window, and the button that copies it. The button is
 * the ink one: on the pages that show a snippet, copying it is the point.
 */
export default function Snippet({
  code,
  name,
  copyLabel,
  download,
  children,
}: {
  code: string;
  name: string;
  copyLabel: string;
  /** File name, when the snippet can also be saved. */
  download?: string;
  children?: React.ReactNode;
}) {
  const { state, copy } = useCopy();

  function save() {
    const url = URL.createObjectURL(new Blob([code], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = download!;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="sw-stack sw-stack-4">
      <div className="sw-code sw-code-plain nac-snippet">
        <div className="sw-code-bar">
          <span className="sw-code-name">{name}</span>
        </div>
        <pre tabIndex={0} aria-label={name}>
          <code>{tint(code)}</code>
        </pre>
      </div>
      <div className="sw-btns">
        <button type="button" className="sw-btn sw-btn-ink" onClick={() => copy(code)}>
          {state === "copied" ? <IconCheck className="sw-icon-sm" /> : <IconCopy className="sw-icon-sm" />}
          {state === "copied" ? "Copied" : copyLabel}
        </button>
        {download && (
          <button type="button" className="sw-btn" onClick={save}>
            <IconDownload className="sw-icon-sm" /> Save as a file
          </button>
        )}
        {children}
      </div>
      <p className={state === "failed" ? "sw-help" : "sw-sr"} role="status">
        {state === "copied" && "The code is copied."}
        {state === "failed" && "The browser did not allow copying. Select the code above and copy it by hand."}
      </p>
    </div>
  );
}
