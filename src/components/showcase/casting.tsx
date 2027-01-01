"use client";

import Image from "next/image";
import { useState } from "react";
import { PhotoViewer } from "@/components/photo-viewer";
import { choice, swipe } from "@/components/showcase/choose";
import { Layers } from "@/components/showcase/layers";
import { Thumbs } from "@/components/showcase/thumbs";
import type { Cast } from "@/data/photos";

/**
 * Model page: a studio. One portrait stands floor to ceiling on coloured paper,
 * with the cast on one side and that person's contact sheet on the other.
 */
export function Casting({ title, cast, children }: { title: string; cast: Cast[]; children: React.ReactNode }) {
  const [{ person, photo }, setShown] = useState({ person: 0, photo: 0 });
  const [open, setOpen] = useState(false);
  const { name, photos, paper } = cast[person];
  const portrait = photos[photo];

  const showPerson = (index: number) =>
    setShown((now) => (now.person === index ? now : { person: index, photo: 0 }));
  const showPhoto = (index: number) => setShown((now) => ({ ...now, photo: index }));

  return (
    <section
      aria-label="Casting"
      style={{ backgroundColor: paper }}
      className="relative flex flex-col overflow-hidden pt-28 pb-8 transition-colors duration-900 md:pt-36 short:grid short:h-svh short:min-h-80 short:grid-cols-[auto_minmax(0,1fr)] short:grid-rows-[auto_auto_1fr] short:gap-x-6 short:pt-16 short:pb-4 stage:block stage:h-svh stage:p-0"
    >
      <div className="gutter stage:relative stage:z-10 stage:w-[calc(50vw-33.34svh)] stage:pt-36 stage:pr-4 short:col-start-2 short:row-start-1 short:pl-0">
        <h1 className="headline text-[clamp(2.5rem,min(5vw,10svh),5.5rem)] motion-safe:animate-widen short:sr-only">{title}</h1>
        <p className="mt-4 max-w-[30ch] text-sm text-bone/80 max-md:sr-only md:text-base short:hidden">{children}</p>
        <ul aria-label="Cast" className="mt-6 flex flex-wrap gap-x-6 stage:mt-[5svh] stage:flex-col short:mt-0 short:gap-x-5">
          {cast.map((member, index) => (
            <li key={member.id}>
              <button
                type="button"
                aria-current={index === person}
                onClick={() => showPerson(index)}
                {...choice(() => showPerson(index))}
                className="min-h-11 text-left font-display text-[clamp(1.125rem,1.9vw,2.25rem)] font-medium whitespace-nowrap text-bone/65 transition-[font-stretch,color] duration-500 ease-out-expo [font-stretch:75%] hover:text-bone aria-[current=true]:font-bold aria-[current=true]:text-bone aria-[current=true]:[font-stretch:115%]"
              >
                {member.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        data-cursor="Open"
        aria-label={`Open full screen: ${portrait.alt}`}
        onClick={() => setOpen(true)}
        {...swipe((direction) => showPhoto((photo + direction + photos.length) % photos.length))}
        className="relative mx-auto mt-5 block aspect-2/3 h-[68svh] max-w-full max-md:aspect-4/5 max-md:h-auto max-md:w-full max-md:short:aspect-2/3 max-md:short:w-auto touch-pan-y overflow-hidden -outline-offset-4 short:col-start-1 short:row-span-3 short:row-start-1 short:mt-0 short:ml-[max(var(--gutter),env(safe-area-inset-left))] short:h-full short:min-h-0 stage:absolute stage:inset-y-0 stage:left-1/2 stage:mt-0 stage:h-full stage:max-w-none stage:-translate-x-1/2"
      >
        <Layers id={portrait.src.src} enter="motion-safe:animate-unroll">
          <Image
            src={portrait.src}
            alt=""
            fill
            loading="eager"
            fetchPriority={person === 0 && photo === 0 ? "high" : undefined}
            placeholder="blur"
            sizes="(min-width: 1024px) 67vh, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </Layers>
        <span className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-ink/70 to-transparent" />
      </button>

      <h2
        key={name}
        style={{ "--letters": name.length } as React.CSSProperties}
        className="headline pointer-events-none relative z-10 -mt-[0.55em] gutter text-[min(12vw,11rem,calc((100vw-2*var(--gutter))/(var(--letters)*0.76)))] stage:text-[min(9.4vw,17svh,calc((100vw-10rem)/(var(--letters)*0.76)))] whitespace-nowrap motion-safe:animate-widen stage:absolute stage:bottom-8 stage:left-0 stage:mt-0 short:hidden"
      >
        {name}
      </h2>

      <Thumbs
        photos={photos}
        active={photo}
        label={`${name}, photographs`}
        onChoose={showPhoto}
        onOpen={() => setOpen(true)}
        className="mt-6 flex gap-2 gutter short:col-start-2 short:row-start-2 short:mt-4 short:pl-0 stage:absolute stage:top-36 stage:right-(--gutter) stage:mt-0 stage:grid stage:grid-cols-3 stage:gap-2 stage:overflow-visible stage:p-0"
        size="h-24 short:h-20 stage:h-auto stage:w-[min((50vw-33.34svh-5.5rem)/3,(100svh-22rem)/4.7)]"
      />

      <PhotoViewer
        photos={photos}
        index={open ? photo : null}
        onIndexChange={(index) => {
          if (index === null) setOpen(false);
          else showPhoto(index);
        }}
      />
    </section>
  );
}
