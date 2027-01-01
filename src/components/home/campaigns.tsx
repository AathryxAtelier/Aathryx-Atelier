"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FilmViewer } from "@/components/film-viewer";
import { type Film, filmLoop, filmPoster, films, filmSize } from "@/data/films";
import { clamp, prefersStill } from "@/lib/motion";

/** The home page shows the first few; the Commercial page has them all. */
const SHOWN = films.slice(0, 6);

const length = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Where the strip rests for each card: in the middle, or as near as the ends allow. */
function rests(strip: HTMLElement) {
  const end = strip.scrollWidth - strip.clientWidth;
  const left = strip.getBoundingClientRect().left - strip.scrollLeft;
  return [...strip.children].map((card) => {
    const box = card.getBoundingClientRect();
    return clamp(box.left - left + box.width / 2 - strip.clientWidth / 2, 0, end);
  });
}

const nearest = (places: number[], to: number) =>
  places.reduce((best, place, i) => (Math.abs(place - to) < Math.abs(places[best] - to) ? i : best), 0);

/** A strip of films to drag, swipe or step through. The page itself never stops. */
export function Campaigns() {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [middle, setMiddle] = useState(0);
  const [end, setEnd] = useState<"start" | "finish" | null>("start");
  const [pointed, setPointed] = useState<number | null>(null);
  const [watching, setWatching] = useState<number | null>(null);
  // The last card is the way to the other films, so the light stays on the one before.
  const active = Math.min(middle, SHOWN.length - 1);
  const lit = pointed ?? active;
  const { light } = SHOWN[lit];

  // The film in focus sets the colour of the light on the page.
  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.style.setProperty("--light", light);
        else root.style.removeProperty("--light");
      },
      { rootMargin: "-45% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--light");
    };
  }, [light]);

  // Where an arrow or a drag is taking the strip, so quick clicks add up.
  const heading = useRef<number | null>(null);
  const settled = useRef<ReturnType<typeof setTimeout>>(undefined);

  function glide(left: number) {
    heading.current = left;
    strip.current?.scrollTo({ left, behavior: prefersStill() ? "instant" : "smooth" });
  }

  function step(direction: 1 | -1) {
    const element = strip.current;
    if (!element) return;
    const from = heading.current ?? element.scrollLeft;
    const places = rests(element);
    const next =
      direction === 1 ? places.find((place) => place > from + 4) : places.findLast((place) => place < from - 4);
    if (next !== undefined) glide(next);
  }

  function follow() {
    const element = strip.current;
    if (!element) return;
    const { scrollLeft, scrollWidth, clientWidth } = element;
    setMiddle(nearest(rests(element), scrollLeft));
    setEnd(scrollLeft < 4 ? "start" : scrollLeft > scrollWidth - clientWidth - 4 ? "finish" : null);
    clearTimeout(settled.current);
    settled.current = setTimeout(() => (heading.current = null), 150);
  }

  // Touch and trackpads scroll the strip natively. This is for a mouse.
  const drag = useRef<{ x: number; from: number; at: number; speed: number; time: number; moved: boolean } | null>(null);
  const dragged = useRef(false);

  function pull(event: React.PointerEvent<HTMLElement>) {
    const gesture = drag.current;
    if (!gesture) return;
    const travel = gesture.x - event.clientX;
    if (!gesture.moved && Math.abs(travel) < 6) return;
    if (!gesture.moved) event.currentTarget.setPointerCapture(event.pointerId);
    gesture.moved = true;
    gesture.speed = (gesture.at - event.clientX) / Math.max(event.timeStamp - gesture.time, 1);
    gesture.at = event.clientX;
    gesture.time = event.timeStamp;
    event.currentTarget.scrollLeft = gesture.from + travel;
  }

  function release(event: React.PointerEvent<HTMLElement>) {
    const gesture = drag.current;
    drag.current = null;
    if (!gesture?.moved) return;
    dragged.current = true;
    // A flick carries on a little, then comes to rest on a film.
    const speed = event.timeStamp - gesture.time < 60 ? gesture.speed : 0;
    const places = rests(event.currentTarget);
    glide(places[nearest(places, event.currentTarget.scrollLeft + speed * 260)]);
  }

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="work-title"
      className="relative overflow-x-clip bg-[radial-gradient(ellipse_70%_55%_at_50%_58%,color-mix(in_srgb,var(--light)_20%,transparent),transparent)] py-16 md:py-20 short:py-6"
    >
      <header className="mb-8 flex items-end justify-between gap-6 gutter md:mb-10 short:mb-4">
        <h2 id="work-title" className="headline text-[clamp(2rem,min(6.4vw,11svh),7rem)]">
          Films like these.
        </h2>
        <div className="flex w-26 shrink-0 flex-wrap items-center gap-2 sm:w-auto md:gap-3">
          <p aria-hidden className="basis-full text-right text-sm text-muted tabular-nums sm:mr-3 sm:basis-auto">
            {active + 1} / {SHOWN.length}
          </p>
          <p role="status" className="sr-only">
            {`Film ${active + 1} of ${SHOWN.length}: ${SHOWN[active].title}`}
          </p>
          <Arrow label="Previous film" off={end === "start"} onClick={() => step(-1)}>
            ←
          </Arrow>
          <Arrow label="Next film" off={end === "finish"} onClick={() => step(1)}>
            →
          </Arrow>
        </div>
      </header>

      <ul
        ref={strip}
        aria-label="Films"
        data-lenis-prevent-horizontal
        onScroll={follow}
        onPointerDown={(event) => {
          dragged.current = false;
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          const { clientX: x, timeStamp: time } = event;
          heading.current = null;
          drag.current = { x, from: event.currentTarget.scrollLeft, at: x, speed: 0, time, moved: false };
        }}
        onPointerMove={pull}
        onPointerUp={release}
        onPointerCancel={() => (drag.current = null)}
        // A card reached with the keyboard comes to the middle, not just into sight.
        onFocus={(event) => {
          const index = [...event.currentTarget.children].findIndex((card) => card.contains(event.target));
          if (event.target.matches(":focus-visible")) glide(rests(event.currentTarget)[index]);
        }}
        onDragStart={(event) => event.preventDefault()}
        // Letting go of a drag is not a click on whatever is under it.
        onClickCapture={(event) => {
          if (!dragged.current || event.detail === 0) return;
          dragged.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        className="scrollbar-none flex snap-mandatory gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain gutter pb-10 select-none [--tall:min(60svh,97vw)] sm:[--tall:min(54svh,43vw)] md:gap-5 pointer-coarse:snap-x pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing short:pb-6 short:[--tall:48svh]"
      >
        {SHOWN.map((film, index) => (
          <li
            key={film.slug}
            className={`w-[calc(var(--tall)*0.8)] shrink-0 snap-center ${
              film.shape === "wide" ? "sm:w-[calc(var(--tall)*16/9)]" : "sm:w-[calc(var(--tall)*0.75)]"
            }`}
          >
            <button
              type="button"
              data-cursor="Play"
              onClick={() => setWatching(index)}
              onPointerEnter={({ pointerType }) => pointerType === "mouse" && setPointed(index)}
              onPointerLeave={() => setPointed(null)}
              onFocus={({ currentTarget }) => currentTarget.matches(":focus-visible") && setPointed(index)}
              onBlur={() => setPointed(null)}
              className="group into-light block w-full cursor-[inherit] text-left -outline-offset-2"
            >
              <span className="relative block h-(--tall) overflow-hidden bg-coal">
                <Image
                  src={filmPoster(film)}
                  alt=""
                  fill
                  sizes={
                    film.shape === "wide"
                      ? "(min-width: 40rem) min(77vw, 96vh), 173vw"
                      : "(min-width: 40rem) min(33vw, 41vh), 78vw"
                  }
                  className="object-cover transition-[scale] duration-1000 ease-out-expo group-hover:scale-103"
                />
                {lit === index && watching === null && <Clip film={film} repeat={pointed === index} />}
              </span>
              <span className="mt-4 flex items-start justify-between gap-4 short:mt-2">
                <span>
                  <span className="sr-only">Play </span>
                  <span className="headline block text-xl md:text-2xl short:text-lg">{film.title}</span>
                  <span className="mt-1.5 block text-sm text-muted short:mt-0.5">{film.kind}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 pt-0.5 text-sm tabular-nums">
                  <svg aria-hidden viewBox="0 0 10 12" className="h-3 fill-(--light)">
                    <path d="M0 0v12l10-6z" />
                  </svg>
                  {length(film.seconds)}
                </span>
              </span>
            </button>
          </li>
        ))}
        <li className="w-[calc(var(--tall)*0.8)] shrink-0 snap-center sm:w-[calc(var(--tall)*0.75)]">
          <Link
            href="/commercial"
            data-cursor="Enter"
            draggable={false}
            className="into-light flex h-(--tall) flex-col justify-between bg-(--light) p-5 text-ink -outline-offset-8 focus-visible:outline-ink md:p-7 short:p-4"
          >
            <span aria-hidden className="text-4xl">→</span>
            <span className="headline text-[clamp(1.75rem,3vw,3.25rem)]">See all {films.length} films</span>
          </Link>
        </li>
      </ul>

      <FilmViewer films={films} index={watching} onIndexChange={setWatching} />
    </section>
  );
}

/** Stays focusable at the ends of the strip, so the keyboard never loses its place. */
function Arrow({
  label,
  off,
  onClick,
  children,
}: {
  label: string;
  off: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={off}
      onClick={onClick}
      className="grid size-12 touch-manipulation place-items-center rounded-full border border-bone/50 text-lg transition-[color,background-color,opacity] duration-300 not-aria-disabled:hover:bg-bone not-aria-disabled:hover:text-ink aria-disabled:cursor-default aria-disabled:opacity-35 md:size-14 short:size-11"
    >
      {children}
    </button>
  );
}

/** The five-second loop over a poster: once by itself, over and over while pointed at. */
function Clip({ film, repeat }: { film: Film; repeat: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element || prefersStill()) return;
    let start: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(start);
        // Films that are only passing by are never fetched.
        if (entry.isIntersecting) start = setTimeout(() => element.play().catch(() => {}), 220);
        else element.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      clearTimeout(start);
      observer.disconnect();
      element.pause();
    };
  }, [repeat]);

  return (
    <video
      ref={video}
      src={filmLoop(film)}
      muted
      loop={repeat}
      playsInline
      preload="none"
      {...filmSize(film)}
      onPlaying={() => setRolling(true)}
      onEnded={() => setRolling(false)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${rolling ? "opacity-100" : "opacity-0"}`}
    />
  );
}
