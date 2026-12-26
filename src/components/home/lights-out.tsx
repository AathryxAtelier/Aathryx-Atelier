"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PhotoViewer } from "@/components/photo-viewer";
import { wallPhotos } from "@/data/photos";

/** A dark room of photographs. The pointer is the only light, until you find the switch. */
export function LightsOut() {
  const section = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  function aim(x: number, y: number) {
    section.current?.style.setProperty("--x", `${x}px`);
    section.current?.style.setProperty("--y", `${y}px`);
  }

  // The dark sheet covers the screen, so it follows the pointer on the page.
  useEffect(() => {
    const move = (event: PointerEvent) => aim(event.clientX, event.clientY);
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <section ref={section} aria-labelledby="lights-title" className="group relative isolate overflow-clip pb-[20vh]" data-on={on}>
      {/* Zero height, so it can stay on screen while the photographs pass under it. */}
      <div className="pointer-events-none sticky top-0 z-10 h-0">
        <div className="absolute inset-x-0 top-0 h-svh bg-[radial-gradient(circle_at_var(--x,50vw)_var(--y,50svh),transparent_9vmax,rgb(5_5_5/0.6)_19vmax,rgb(5_5_5/0.95)_29vmax)] transition-opacity duration-700 group-data-[on=true]:opacity-0" />
        <div className="absolute inset-x-0 top-0 h-svh bg-[radial-gradient(circle_at_var(--x,50vw)_var(--y,50svh),color-mix(in_srgb,var(--light)_16%,transparent),transparent_24vmax)] mix-blend-screen transition-opacity duration-700 group-data-[on=true]:opacity-0" />
        <button
          type="button"
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className="pointer-events-auto absolute top-[calc(100svh-4.75rem)] left-[max(var(--gutter),env(safe-area-inset-left))] flex min-h-11 items-center gap-3 rounded-full bg-bone py-2.5 pr-5 pl-3 text-sm font-medium text-ink transition-colors hover:bg-(--light) md:top-[calc(100svh-5.25rem)]"
        >
          <span className="flex h-5 w-9 rounded-full bg-ink p-0.5">
            <span className={`size-4 rounded-full transition-[translate,background-color] duration-300 ${on ? "translate-x-4 bg-(--light)" : "bg-muted"}`} />
          </span>
          House lights
        </button>
      </div>

      <div className="relative z-20 gutter pt-[24vh] pb-[12vh]">
        <h2 id="lights-title" className="headline reveal max-w-[12ch] type-section">
          Everyone looks where the light falls.
        </h2>
        <p className="mt-8 max-w-[38ch] text-muted md:text-lg">
          So we choose where it falls. Look around.
        </p>
      </div>

      <ul className="gutter-tight columns-2 gap-3 md:columns-4 md:gap-5">
        {wallPhotos.map((photo, index) => (
          <li key={photo.src.src} className="mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              data-cursor="Open"
              aria-label={`Open photo: ${photo.alt}`}
              onClick={() => setOpen(index)}
              // Keyboard visitors carry the light with their focus.
              onFocus={(event) => {
                if (!event.currentTarget.matches(":focus-visible")) return;
                const box = event.currentTarget.getBoundingClientRect();
                aim(box.left + box.width / 2, box.top + box.height / 2);
              }}
              className="block w-full overflow-hidden"
            >
              <Image
                src={photo.src}
                alt=""
                sizes="(min-width: 768px) 25vw, 50vw"
                className="h-auto w-full transition-[scale] duration-1000 ease-out-expo hover:scale-106"
              />
            </button>
          </li>
        ))}
      </ul>

      <PhotoViewer photos={wallPhotos} index={open} onIndexChange={setOpen} />
    </section>
  );
}
