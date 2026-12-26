"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { filmLoop, films } from "@/data/films";
import { concertCollections, modelCollections, momentPhotos } from "@/data/photos";
import { categories } from "@/data/site";
import { prefersStill } from "@/lib/motion";

const ROOMS: Record<(typeof categories)[number]["href"], { line: string; image: string | StaticImageData; film?: string }> = {
  "/commercial": { line: "Films for brands, venues and products", image: "/films/night-ride.jpg", film: "night-ride" },
  "/concert": { line: "Live shows, from the pit", image: concertCollections.find(({ id }) => id === "chaar-diwaari")!.photos[0].src },
  "/model": { line: "Portraits, editorial and talent", image: modelCollections[0].photos[2].src },
  "/moments": { line: "What happens between the takes", image: momentPhotos[0].src },
};

/** Four doors, cut at the angle of the sail in the logo. */
export function Rooms() {
  return (
    <section aria-labelledby="rooms-title" className="overflow-hidden py-[14vh]">
      <h2 id="rooms-title" className="headline reveal gutter type-section mb-12 md:mb-16">
        What we point it at.
      </h2>
      <ul className="grid gap-2 sm:grid-cols-2 doors:-mx-[9svh] doors:flex doors:h-[82svh] doors:gap-3">
        {categories.map(({ label, href }, index) => (
          <Room key={href} label={label} href={href} first={index === 0} {...ROOMS[href]} />
        ))}
      </ul>
    </section>
  );
}

function Room({
  label,
  href,
  line,
  image,
  film,
  first,
}: {
  label: string;
  href: string;
  line: string;
  image: string | StaticImageData;
  film?: string;
  /** The first door starts off screen, so its label has to stand further in. */
  first: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const clip = films.find(({ slug }) => slug === film);
  const play = () => {
    if (!prefersStill()) video.current?.play().catch(() => {});
  };

  return (
    <li className={`relative h-[34svh] min-h-44 overflow-hidden transition-[flex-grow] duration-900 ease-out-expo doors:h-auto doors:basis-0 doors:-skew-x-12 doors:hover:grow-[2.3] doors:has-focus-visible:grow-[2.3] ${first ? "doors:grow-[1.7]" : "doors:grow"}`}>
      <Link
        href={href}
        data-cursor="Enter"
        onPointerEnter={play}
        onFocus={play}
        onPointerLeave={() => video.current?.pause()}
        onBlur={() => video.current?.pause()}
        className="group block size-full -outline-offset-4"
      >
        {/* Leans back against the door, and wide enough to cover its corners. */}
        <span className="absolute inset-y-0 left-1/2 block w-full -translate-x-1/2 doors:w-[max(100%,46vw)] doors:skew-x-12 doors:scale-x-[1.45] doors:scale-y-[1.12]">
          <span className="absolute inset-0 doors:scale-x-[0.69] doors:scale-y-[0.893]">
            <span className="absolute inset-0 doors:-inset-x-[24%] doors:-inset-y-[6%]">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-[50%_30%] brightness-60 transition-[filter,scale] duration-900 ease-out-expo group-hover:scale-104 group-hover:brightness-100 group-focus-visible:brightness-100"
              />
              {clip && (
                <video
                  ref={video}
                  src={filmLoop(clip)}
                  muted
                  loop
                  playsInline
                  preload="none"
                  width={540}
                  height={960}
                  className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              )}
            </span>
          </span>
        </span>
        <span className={`absolute inset-x-0 bottom-0 block bg-linear-to-t from-ink/85 to-transparent px-5 pt-20 pb-5 doors:pr-4 doors:pb-10 ${first ? "doors:pl-[calc(18svh+2.5rem)]" : "doors:pl-14"}`}>
          <span className="block doors:skew-x-12">
            <span className="headline block whitespace-nowrap text-[1.75rem] doors:text-[clamp(1.5rem,2.2vw,3rem)]">{label}</span>
            <span className="mt-2 block text-sm text-bone/80 doors:max-w-[min(15rem,16vw)]">{line}</span>
          </span>
        </span>
      </Link>
    </li>
  );
}
