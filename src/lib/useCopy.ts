"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copied" | "error";

/**
 * Copies text to the clipboard and tracks a brief confirmation state,
 * clearing any pending timeout if the component unmounts.
 */
export function useCopy(resetMs = 1800) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string) => {
      clearTimeout(timer.current);
      try {
        await navigator.clipboard.writeText(text);
        setStatus("copied");
        timer.current = setTimeout(() => setStatus("idle"), resetMs);
        return true;
      } catch {
        setStatus("error");
        return false;
      }
    },
    [resetMs],
  );

  return { status, copied: status === "copied", copy };
}
