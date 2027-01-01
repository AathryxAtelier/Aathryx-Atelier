"use client";

import Image from "next/image";
import { useRef } from "react";
import { choice, useKeepInView } from "@/components/showcase/choose";
import type { Photo } from "@/data/photos";

/** Every photo in a set, small. The chosen one is lit; choosing it again opens it. */
export function Thumbs({
  photos,
  active,
  label,
  onChoose,
  onOpen,
  className,
  size,
}: {
  photos: Photo[];
  active: number;
  label: string;
  onChoose: (index: number) => void;
  onOpen: () => void;
  className: string;
  /** Height or width of one thumbnail; its proportions give the other side. */
  size: string;
}) {
  const strip = useRef<HTMLUListElement>(null);
  useKeepInView(strip, active);

  return (
    <ul ref={strip} aria-label={label} className={`scrollbar-none overflow-x-auto overscroll-x-contain ${className}`}>
      {photos.map((photo, index) => (
        <li key={photo.src.src} className="shrink-0">
          <button
            type="button"
            aria-label={photo.alt}
            aria-current={index === active}
            onClick={() => (index === active ? onOpen() : onChoose(index))}
            {...choice(() => onChoose(index))}
            style={{ aspectRatio: photo.src.width / photo.src.height }}
            className={`group relative block overflow-hidden -outline-offset-2 ${size}`}
          >
            <Image
              src={photo.src}
              alt=""
              fill
              loading="lazy"
              fetchPriority="low"
              placeholder="blur"
              sizes="8rem"
              className="object-cover brightness-70 transition-[filter,scale] duration-500 ease-out-expo group-hover:brightness-100 group-aria-[current=true]:scale-106 group-aria-[current=true]:brightness-100"
            />
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-(--light) transition-transform duration-500 ease-out-expo group-aria-[current=true]:scale-x-100" />
          </button>
        </li>
      ))}
    </ul>
  );
}
