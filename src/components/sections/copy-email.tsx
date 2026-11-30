"use client";

import { useRef, useState } from "react";

/** Shows the address as selectable text with a copy button. Falls back to selecting the text. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "selected">("idle");
  const textRef = useRef<HTMLSpanElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      const range = document.createRange();
      if (textRef.current) range.selectNodeContents(textRef.current);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      setState("selected");
    }
    window.setTimeout(() => setState("idle"), 1600);
  };

  return (
    <div className="flex max-w-[420px] items-center justify-between gap-3 rounded-full border border-line-2 bg-ink-0/60 py-1 pr-1 pl-4">
      <span ref={textRef} className="min-w-0 text-data break-all text-fg">
        {email}
      </span>
      <button
        type="button"
        onClick={copy}
        className="min-h-10 min-w-16 rounded-full bg-white/[0.06] px-4 font-mono text-xs text-violet-hi transition-colors hover:bg-white/10"
      >
        {state === "copied" ? "Copied" : state === "selected" ? "Selected" : "Copy"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied"
          ? "Email address copied"
          : state === "selected"
            ? "Email address selected"
            : ""}
      </span>
    </div>
  );
}
