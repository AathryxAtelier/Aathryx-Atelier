"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { filmLoop, films } from "@/data/films";
import { concertPhotos, modelCollections, momentPhotos } from "@/data/photos";
import { categories } from "@/data/site";
import { prefersStill } from "@/lib/motion";

const ROOMS: Record<(typeof categories)[number]["href"], { line: string; image: string | StaticImageData; film?: string }> = {
  "/commercial": { line: "Films for brands, venues and products", image: "/films/night-ride.jpg", film: "night-ride" },
  "/concert": { line: "Live shows, from the pit", image: concertPhotos[0].src },
  "/model": { line: "Portraits, editorial and talent", image: modelCollections[0].photos[2].src },
  "/moments": { line: "What happens between the takes", image: momentPhotos[0].src },
};

/** Four doors, cut at the angle of the sail in the logo. */
export function Rooms() {
  return (
    <section aria-labelledby="rooms-title" className="overflow-hidden py-[14vh]">
      <h2 id="rooms-title" className="headline reveal mb-12 px-5 text-[clamp(34px,8.6vw,150px)] md:mb-16 md:px-10">
        What we point it at.
      </h2>
      <ul className="flex flex-col gap-2 md:-mx-[9svh] md:h-[82svh] md:flex-row md:gap-3">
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
    <li className={`relative h-[34svh] overflow-hidden transition-[flex-grow] duration-900 ease-out-expo md:h-auto md:basis-0 md:-skew-x-12 md:hover:grow-[2.3] md:has-focus-visible:grow-[2.3] ${first ? "md:grow-[1.7]" : "md:grow"}`}>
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
        <span className="absolute inset-y-0 left-1/2 block w-full -translate-x-1/2 md:w-[max(100%,46vw)] md:skew-x-12 md:scale-x-[1.45] md:scale-y-[1.12]">
          <span className="absolute inset-0 md:scale-x-[0.69] md:scale-y-[0.893]">
            <span className="absolute inset-0 md:-inset-x-[24%] md:-inset-y-[6%]">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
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
        <span className={`absolute inset-x-0 bottom-0 block bg-linear-to-t from-ink/85 to-transparent px-5 pt-20 pb-5 md:pr-4 md:pb-10 ${first ? "md:pl-[calc(18svh+2.5rem)]" : "md:pl-14"}`}>
          <span className="block md:skew-x-12">
            <span className="headline block whitespace-nowrap text-[clamp(28px,2.5vw,48px)]">{label}</span>
            <span className="mt-2 block text-sm text-bone/80 md:max-w-60">{line}</span>
          </span>
        </span>
      </Link>
    </li>
  );
}
