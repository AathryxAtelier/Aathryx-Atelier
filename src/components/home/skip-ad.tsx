"use client";

import { useRef, useState } from "react";
import { scrollPage } from "@/components/smooth-scroll";
import { clamp } from "@/lib/motion";

const LABELS = ["Skip ad", "Nope", "Too slow", "Nice try", "Fine. Skip."];
const GIVE_UP = LABELS.length - 1;

/**
 * The button everybody reaches for. It dodges the pointer a few times, then
 * gives in. Keyboard and screen reader presses always work first time.
 */
export function SkipAd() {
  const area = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [dodges, setDodges] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function dodge() {
    if (dodges >= GIVE_UP || !area.current || !button.current) return;
    const room = area.current.getBoundingClientRect();
    const box = button.current.getBoundingClientRect();
    // Jump to the far side of the section, but stay on the screen.
    const top = Math.max(room.top, 90);
    const bottom = Math.min(room.bottom, window.innerHeight - 110);
    const toLeft = box.left + box.width / 2 > room.width / 2;
    const x = toLeft
      ? 24 + Math.random() * room.width * 0.2
      : room.width - box.width - 24 - Math.random() * room.width * 0.2;
    const y = clamp(top + Math.random() * (bottom - top - box.height), top, bottom - box.height);

    setOffset(({ x: oldX, y: oldY }) => ({
      x: oldX + x - (box.left - room.left),
      y: oldY + y - box.top,
    }));
    setDodges(dodges + 1);
  }

  return (
    <section
      ref={area}
      aria-label="Our promise"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-32 text-center short:py-20"
    >
      <h2 className="headline reveal type-section">
        People skip ads.
        <br />
        We make the other&nbsp;kind.
      </h2>

      <button
        ref={button}
        type="button"
        onPointerEnter={(event) => event.pointerType === "mouse" && dodge()}
        onPointerDown={(event) => event.pointerType !== "mouse" && dodge()}
        onClick={(event) => {
          // detail is 0 for keyboard and assistive technology.
          if (event.detail === 0 || dodges >= GIVE_UP) {
            const next = area.current?.nextElementSibling;
            if (next) scrollPage(next.getBoundingClientRect().top + window.scrollY);
          }
        }}
        style={{ translate: `${offset.x}px ${offset.y}px` }}
        className="mt-16 short:mt-8 flex items-center gap-3 border border-white/40 bg-black px-6 py-4 transition-[translate] duration-500 ease-out-expo motion-reduce:transition-none"
      >
        {LABELS[dodges]} <span aria-hidden>▶|</span>
      </button>
    </section>
  );
}
