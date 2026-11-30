"use client";

import { useEffect, useState } from "react";

/**
 * Types each role, pauses, deletes, then moves to the next (the previous site's
 * Typed.js effect, without the library). Screen readers get the full list once.
 * With reduced motion the first role is shown statically.
 */
export function TypedRoles({ roles }: { roles: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const word = roles[index] ?? "";
    let delay = deleting ? 40 : 75;
    if (!deleting && length === word.length) delay = 1600;
    if (deleting && length === 0) delay = 250;

    const id = window.setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [animate, deleting, index, length, roles]);

  const text = animate ? (roles[index] ?? "").slice(0, length) : roles[0];

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" className="caret">
        {text}
      </span>
    </>
  );
}
