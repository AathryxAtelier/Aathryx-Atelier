"use client";

import { useEffect, useRef, useState } from "react";
import { lerp, prefersStill } from "@/lib/motion";

/**
 * The logo's orb, following the mouse. Over anything with a `data-cursor`
 * label it swells into a disc and shows the label. Mouse only.
 */
export function CursorLight() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const still = prefersStill();
    let last: { x: number; y: number } | null = null;
    const at = { x: 0, y: 0 };
    let frame = 0;
    let before = 0;

    // Trails the mouse, and stops asking for frames once it has caught up.
    const follow = (time: number) => {
      if (!last) return;
      const ease = still ? 1 : 1 - Math.exp(-Math.min(time - before, 50) / 75);
      before = time;
      at.x = lerp(at.x, last.x, ease);
      at.y = lerp(at.y, last.y, ease);
      const settled = Math.hypot(last.x - at.x, last.y - at.y) < 0.1;
      if (ref.current) ref.current.style.translate = `${at.x}px ${at.y}px`;
      frame = settled ? 0 : requestAnimationFrame(follow);
    };

    const read = (target: Element | null) =>
      setLabel(target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      // Start where the mouse is, not from the corner.
      if (!last) Object.assign(at, { x: event.clientX, y: event.clientY });
      last = { x: event.clientX, y: event.clientY };
      if (!frame) {
        before = performance.now();
        frame = requestAnimationFrame(follow);
      }
      setShown(true);
      read(event.target as Element);
    };
    const scroll = () => last && read(document.elementFromPoint(last.x, last.y));
    const leave = () => setShown(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-40 hidden pointer-fine:block"
    >
      <div
        className={`-mt-11 -ml-11 grid size-22 place-items-center rounded-full bg-(--light) text-center text-sm leading-tight font-semibold text-ink transition-[scale,opacity] duration-500 ease-out-expo ${
          !shown ? "scale-0 opacity-0" : label ? "scale-100" : "scale-[0.13]"
        }`}
      >
        <span className={`transition-opacity duration-200 ${label ? "opacity-100" : "opacity-0"}`}>
          {label}
        </span>
      </div>
    </div>
  );
}
