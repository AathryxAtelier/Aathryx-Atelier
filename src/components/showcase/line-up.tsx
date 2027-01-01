"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PhotoViewer } from "@/components/photo-viewer";
import { choice, swipe } from "@/components/showcase/choose";
import { Layers } from "@/components/showcase/layers";
import { Thumbs } from "@/components/showcase/thumbs";
import type { Collection, Photo } from "@/data/photos";

/**
 * Concert page: the whole bill stands side by side as slices of stage, and the
 * acts swing open in turn. Upright screens stack the slices instead.
 *
 * The turns wait while the mouse rests on a choice, and stop for good, until
 * Play is pressed, once someone taps or uses the keyboard.
 */
export function LineUp({
  title,
  acts,
  children,
}: {
  title: string;
  acts: Collection[];
  children: React.ReactNode;
}) {
  const [{ act, photo, last }, setShown] = useState<Shown>({ act: 0, photo: 0 });
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const next = (act + 1) % acts.length;

  useEffect(() => {
    if (!list.current) return;
    // On screen means it reaches the middle of the window.
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      rootMargin: "-45% 0px",
    });
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  const showAct = (index: number) =>
    setShown((now) =>
      now.act === index ? now : { act: index, photo: 0, last: { act: now.act, photo: now.photo } },
    );
  const showPhoto = (index: number) =>
    setShown((now) => (now.photo === index ? now : { ...now, photo: index }));

  const chooseAct = (index: number) => {
    showAct(index);
    setHeld(true);
  };
  const choosePhoto = (index: number) => {
    showPhoto(index);
    setHeld(true);
  };

  return (
    <section aria-label="Line-up" className="flex flex-col pt-24 pb-5 md:pt-32 landscape:h-svh landscape:min-h-80 short:pt-16 short:pb-3">
      <header className="mb-4 flex items-end justify-between gap-6 gutter md:mb-6 short:order-last short:mt-2 short:mb-0">
        <h1 className="headline short:sr-only text-[clamp(2.5rem,min(6vw,11svh),6.5rem)] motion-safe:animate-widen">{title}</h1>
        <div className="flex items-end gap-10">
          <p className="max-w-[40ch] text-sm text-muted max-md:sr-only md:text-base short:sr-only">{children}</p>
          <button
            type="button"
            onClick={() => {
              setPlaying(!playing);
              setHeld(false);
            }}
            className="-m-3 min-w-16 p-3 text-left text-sm text-bone/85 hover:text-bone motion-reduce:hidden md:text-base short:py-1 short:text-sm"
          >
            {playing ? "Pause" : "Play"}
            <span className="sr-only"> line-up</span>
          </button>
        </div>
      </header>

      <ul
        ref={list}
        onPointerLeave={() => setHeld(false)}
        onPointerUp={(event) => {
          if (event.pointerType !== "mouse") setPlaying(false);
        }}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) setPlaying(false);
        }}
        className="flex min-h-0 flex-1 flex-col gap-1.5 gutter landscape:flex-row"
      >
        {acts.map(({ id, name, photos }, index) => {
          const chosen = index === act;
          const closing = !chosen && index === last?.act;
          const current = photos[chosen ? photo : closing ? last.photo : 0];

          return (
            <li
              key={id}
              id={id}
              className={`relative overflow-hidden bg-coal transition-[height,flex-grow] duration-900 ease-out-expo motion-reduce:transition-none landscape:h-auto landscape:basis-[max(2.75rem,6vw)] ${
                chosen ? "h-[50svh] md:h-[58svh] landscape:grow" : "h-10 md:h-14 landscape:grow-0"
              }`}
            >
              <button
                type="button"
                data-cursor={chosen ? "Open" : undefined}
                aria-label={chosen ? `Open full screen: ${current.alt}` : name}
                aria-expanded={chosen}
                onClick={() => (chosen ? setOpen(true) : chooseAct(index))}
                {...choice(() => {
                  if (!chosen) chooseAct(index);
                })}
                onFocus={undefined}
                {...swipe((direction) => {
                  if (chosen) showPhoto((photo + direction + photos.length) % photos.length);
                })}
                className="group absolute inset-0 touch-pan-y -outline-offset-4"
              >
                <Image
                  src={photos[0].src}
                  alt=""
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(orientation: landscape) 40vh, 100vw"
                  className="object-cover object-[50%_35%] brightness-55 transition-[filter] duration-500 group-hover:brightness-100"
                />
                {(chosen || closing) && (
                  <span
                    className={`absolute inset-0 block transition-opacity duration-900 motion-reduce:transition-none ${
                      chosen ? "motion-safe:animate-fade" : "opacity-0"
                    }`}
                  >
                    <Layers id={current.src.src} enter="motion-safe:animate-develop">
                      <Photograph photo={current} priority={last ? undefined : "high"} />
                    </Layers>
                  </span>
                )}
                {/* Fetched ahead of its turn, so it opens sharp. */}
                {playing && index === next && !closing && (
                  <span className="hidden">
                    <Photograph photo={photos[0]} priority="low" />
                  </span>
                )}
                <span
                  className={`absolute inset-0 ${
                    chosen
                      ? "bg-linear-to-t from-ink/90 via-ink/20 via-40% to-transparent to-60%"
                      : "bg-linear-to-r from-ink/70 to-transparent landscape:bg-linear-to-b landscape:to-60%"
                  }`}
                />
              </button>

              <div
                key={String(chosen)}
                className={`pointer-events-none absolute motion-safe:animate-fade motion-safe:[animation-delay:0.15s] ${
                  chosen
                    ? "inset-x-0 bottom-0 flex flex-col gap-4 p-4 md:p-6 short:gap-2 short:p-3"
                    : "inset-0 flex items-center px-4 landscape:items-start landscape:justify-center landscape:px-0 landscape:py-5"
                }`}
              >
                <h2
                  className={`headline whitespace-nowrap ${
                    chosen
                      ? "text-[clamp(1.75rem,min(5vw,11svh),5.5rem)]"
                      : "text-lg landscape:[writing-mode:vertical-rl] short:text-base"
                  }`}
                >
                  {name}
                </h2>
                {chosen && (
                  <Thumbs
                    photos={photos}
                    active={photo}
                    label={`${name}, photographs`}
                    onChoose={choosePhoto}
                    onOpen={() => setOpen(true)}
                    className="pointer-events-auto flex gap-2"
                    size="h-16 md:h-[max(4rem,9svh)] short:h-12"
                  />
                )}
              </div>

              {chosen && playing && (
                <span
                  key={photo}
                  onAnimationEnd={() => showAct(next)}
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left bg-(--light) motion-safe:animate-turn motion-reduce:hidden ${
                    held || open || !onScreen ? "[animation-play-state:paused]!" : ""
                  }`}
                />
              )}
            </li>
          );
        })}
      </ul>

      <PhotoViewer
        photos={acts[act].photos}
        index={open ? photo : null}
        onIndexChange={(index) => {
          if (index === null) setOpen(false);
          else showPhoto(index);
        }}
      />
    </section>
  );
}

interface Shown {
  act: number;
  photo: number;
  /** What was open before, kept while it closes. */
  last?: { act: number; photo: number };
}

/** Wide photos fill the slice. Upright ones stay whole, in their own light. */
function Photograph({ photo, priority }: { photo: Photo; priority?: "high" | "low" }) {
  const upright = photo.src.height > photo.src.width;

  return (
    <span className="absolute inset-0 block bg-ink">
      {upright && (
        <Image src={photo.src} alt="" fill loading="eager" sizes="8rem" className="scale-125 object-cover opacity-60 blur-3xl portrait:hidden" />
      )}
      <span
        style={{ "--shape": photo.src.width / photo.src.height } as React.CSSProperties}
        className={`absolute inset-0 block ${upright ? "landscape:right-auto landscape:left-1/2 landscape:-translate-x-1/2 landscape:aspect-(--shape) landscape:feather" : ""}`}
      >
        <Image
          src={photo.src}
          alt=""
          fill
          loading="eager"
          fetchPriority={priority}
          placeholder="blur"
          sizes={upright ? "(orientation: landscape) 60vh, 100vw" : "(orientation: landscape) 80vw, 90vh"}
          className="object-cover object-[50%_30%]"
        />
      </span>
    </span>
  );
}
