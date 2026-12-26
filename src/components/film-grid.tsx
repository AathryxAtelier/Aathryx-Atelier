"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FilmViewer } from "@/components/film-viewer";
import { type Film, filmLoop, filmPoster, films, filmSize } from "@/data/films";
import { prefersStill } from "@/lib/motion";

export function FilmGrid() {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-flow-dense grid-cols-2 gap-x-3 gutter-tight gap-y-10 pb-[8vh] md:grid-cols-6 md:gap-x-5 md:gap-y-16">
        {films.map((film, index) => (
          <FilmCard key={film.slug} film={film} eager={index < 2} onOpen={() => setPlaying(index)} />
        ))}
      </ul>
      <FilmViewer films={films} index={playing} onIndexChange={setPlaying} />
    </>
  );
}

/** Previews on hover or focus; opens the whole film with sound. */
function FilmCard({ film, eager, onOpen }: { film: Film; eager: boolean; onOpen: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [previewing, setPreviewing] = useState(false);
  const size = filmSize(film);

  function preview(on: boolean) {
    if (on && prefersStill()) return;
    setPreviewing(on);
    if (on) video.current?.play().catch(() => {});
    else video.current?.pause();
  }

  return (
    <li
      style={{ "--light": film.light } as React.CSSProperties}
      className={`reveal ${film.shape === "wide" ? "group/wide col-span-2 md:col-span-4 md:nth-last-[-n+2]:col-span-3" : "md:col-span-2"}`}
    >
      <button
        type="button"
        data-cursor="Play"
        aria-label={`Play ${film.title}`}
        onClick={onOpen}
        onPointerEnter={() => preview(true)}
        onPointerLeave={() => preview(false)}
        onFocus={() => preview(true)}
        onBlur={() => preview(false)}
        className={`relative block w-full overflow-hidden transition-shadow duration-700 hover:shadow-[0_0_120px_0_color-mix(in_srgb,var(--light)_40%,transparent)] ${
          film.shape === "wide" ? "aspect-video md:not-group-nth-last-[-n+2]/wide:aspect-auto md:not-group-nth-last-[-n+2]/wide:h-[min(44vw,86svh)]" : "aspect-9/16 md:aspect-auto md:h-[min(44vw,86svh)]"
        }`}
      >
        <Image
          src={filmPoster(film)}
          alt=""
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          sizes={film.shape === "wide" ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
          className="object-cover"
        />
        <video
          ref={video}
          src={filmLoop(film)}
          muted
          loop
          playsInline
          preload="none"
          {...size}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${previewing ? "opacity-100" : "opacity-0"}`}
        />
      </button>
      <h2 className="headline mt-4 text-[clamp(1.125rem,2.4vw,2.6rem)]">{film.title}</h2>
      <p className="mt-1.5 text-sm">{film.kind}</p>
      <p className="mt-1.5 max-w-[46ch] text-sm text-muted">{film.description}</p>
    </li>
  );
}
