"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FilmViewer } from "@/components/film-viewer";
import { choice, swipe, useKeepInView } from "@/components/showcase/choose";
import { Layers } from "@/components/showcase/layers";
import { type Film, filmLoop, filmPoster, films, filmSize } from "@/data/films";
import { prefersStill } from "@/lib/motion";

/** Commercial page: one film fills the room, and the programme picks which. */
export function ScreeningRoom({ title, children }: { title: string; children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const [watching, setWatching] = useState(false);
  const [held, setHeld] = useState(false);
  const programme = useRef<HTMLUListElement>(null);
  const film = films[active];
  useKeepInView(programme, active);

  // The film on screen colours the light on the rest of the page.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--light", film.light);
    return () => {
      root.style.removeProperty("--light");
    };
  }, [film]);

  const step = (direction: 1 | -1) => setActive((active + direction + films.length) % films.length);

  return (
    <section aria-label="Films" className="relative flex h-svh min-h-80 flex-col overflow-hidden">
      <button
        type="button"
        data-cursor="Play"
        aria-label={`Play ${film.title}`}
        onClick={() => setWatching(true)}
        {...swipe(step)}
        className="absolute inset-0 touch-pan-y -outline-offset-4"
      >
        <Layers id={film.slug} enter="motion-safe:animate-develop">
          <Screen film={film} first={active === 0} paused={held || watching} />
        </Layers>
        <span className="absolute inset-0 bg-linear-to-t from-ink via-ink/25 via-35% to-transparent to-65%" />
        <span className="absolute inset-y-0 right-0 hidden w-[34rem] bg-linear-to-l from-ink/85 to-transparent stage:block" />
      </button>

      <header className="pointer-events-none relative gutter pt-36 max-md:sr-only short:sr-only">
        <h1 className="headline text-[clamp(1.5rem,2.4vw,2.75rem)] text-shadow-lg/40 motion-safe:animate-widen">{title}</h1>
        <p className="mt-3 max-w-[30ch] text-sm text-bone/85 text-shadow-lg/60">{children}</p>
      </header>

      <div className="pointer-events-none relative mt-auto flex flex-col gap-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:pb-8 short:gap-3">
        <div key={film.slug} className="gutter [--rise:24px] motion-safe:animate-rise stage:max-w-[calc(100%-24rem)]">
          <h2 className="headline text-[clamp(2.125rem,min(7vw,15svh),8rem)]">{film.title}</h2>
          <p className="mt-3 text-sm font-medium md:text-base short:mt-1">{film.kind}</p>
          <p className="mt-1 max-w-[46ch] text-sm text-bone/80 md:text-base short:hidden">{film.description}</p>
        </div>

        <ul
          ref={programme}
          aria-label="Programme"
          className="scrollbar-none pointer-events-auto flex gap-2 overflow-x-auto overscroll-x-contain gutter stage:absolute stage:right-0 stage:bottom-28 stage:w-[22rem] stage:flex-col stage:gap-1.5 stage:overflow-visible"
        >
          {films.map((item, index) => (
            <li key={item.slug} className="shrink-0">
              <button
                type="button"
                aria-label={item.title}
                aria-current={index === active}
                onClick={() => (index === active ? setWatching(true) : setActive(index))}
                {...choice(() => setActive(index))}
                className="group flex items-center gap-4 text-left -outline-offset-2 stage:w-full"
              >
                <span
                  className={`relative block h-16 shrink-0 overflow-hidden short:h-12 stage:h-[min(3.75rem,calc((100svh-17rem)/9))] stage:aspect-video ${
                    item.shape === "wide" ? "aspect-video" : "aspect-3/4"
                  }`}
                >
                  <Image
                    src={filmPoster(item)}
                    alt=""
                    fill
                    loading="lazy"
                    fetchPriority="low"
                    sizes="8rem"
                    className="object-cover brightness-65 transition-[filter,scale] duration-500 ease-out-expo group-hover:brightness-100 group-aria-[current=true]:scale-106 group-aria-[current=true]:brightness-100"
                  />
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-(--light) transition-transform duration-500 ease-out-expo group-aria-[current=true]:scale-x-100" />
                </span>
                <span className="hidden text-sm text-bone/70 transition-[color,translate] duration-500 ease-out-expo group-hover:text-bone group-aria-[current=true]:translate-x-1.5 group-aria-[current=true]:font-semibold group-aria-[current=true]:text-bone stage:block">
                  {item.title}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6 gutter text-sm *:pointer-events-auto">
          <button
            type="button"
            onClick={() => setWatching(true)}
            className="rounded-full bg-bone px-6 py-3.5 font-semibold text-ink transition-colors duration-500 hover:bg-(--light)"
          >
            Play with sound
          </button>
          <button type="button" onClick={() => setHeld(!held)} className="-m-3 p-3 text-bone/85 hover:text-bone motion-reduce:hidden">
            {held ? "Resume" : "Pause"}
            <span className="max-sm:sr-only"> preview</span>
          </button>
        </div>
      </div>

      <FilmViewer
        films={films}
        index={watching ? active : null}
        onIndexChange={(index) => {
          if (index === null) setWatching(false);
          else setActive(index);
        }}
      />
    </section>
  );
}

/** Fills the room when the film and the room are the same way up, else sits whole in its own glow. */
function Screen({ film, first, paused }: { film: Film; first: boolean; paused: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [rolling, setRolling] = useState(false);
  const fit =
    film.shape === "wide"
      ? "object-cover portrait:object-contain portrait:object-[50%_36%]"
      : "object-cover";

  useEffect(() => {
    const element = video.current;
    if (!element || paused || prefersStill()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.pause();
    };
  }, [paused]);

  return (
    <span className="absolute inset-0 block bg-ink">
      <Image
        src={filmPoster(film)}
        alt=""
        fill
        loading="eager"
        sizes="8rem"
        className={`scale-125 object-cover opacity-60 blur-3xl ${film.shape === "wide" ? "landscape:hidden" : "portrait:hidden"}`}
      />
      <span className={`absolute inset-0 block ${film.shape === "tall" ? "landscape:right-auto landscape:left-1/2 landscape:-translate-x-1/2 landscape:aspect-9/16 landscape:feather" : ""}`}>
        <Image
          src={filmPoster(film)}
          alt=""
          fill
          loading="eager"
          fetchPriority={first ? "high" : undefined}
          sizes={film.shape === "wide" ? "100vw" : "(orientation: landscape) 56vh, 100vw"}
          className={fit}
        />
        <video
          ref={video}
          src={filmLoop(film)}
          muted
          loop
          playsInline
          preload="none"
          {...filmSize(film)}
          onPlaying={() => setRolling(true)}
          className={`absolute inset-0 size-full transition-opacity duration-500 ${fit} ${rolling ? "opacity-100" : "opacity-0"}`}
        />
      </span>
    </span>
  );
}
