"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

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

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const follow = (axis: "x" | "y") =>
      still
        ? gsap.quickSetter(ref.current, axis, "px")
        : gsap.quickTo(ref.current, axis, { duration: 0.45, ease: "power3.out" });
    const x = follow("x");
    const y = follow("y");
    let last: { x: number; y: number } | null = null;

    const read = (target: Element | null) =>
      setLabel(target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      // Start where the mouse is, not from the corner.
      if (last) {
        x(event.clientX);
        y(event.clientY);
      } else {
        x(event.clientX, event.clientX);
        y(event.clientY, event.clientY);
      }
      last = { x: event.clientX, y: event.clientY };
      setShown(true);
      read(event.target as Element);
    };
    const scroll = () => last && read(document.elementFromPoint(last.x, last.y));
    const leave = () => setShown(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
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
