"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Copies text and says so for a moment. "failed" when the browser refuses. */
export function useCopy() {
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string) => {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState(""), next === "copied" ? 1800 : 5000);
  }, []);

  return { state, copy };
}
