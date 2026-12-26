"use client";

import Image from "next/image";
import { useState } from "react";
import { PhotoViewer } from "@/components/photo-viewer";
import type { Photo } from "@/data/photos";

/**
 * Photographs at their own proportions, in columns. Any photo opens in the
 * viewer. They do not use `reveal`: Safari loses track of scroll inside columns
 * and leaves photos invisible.
 */
export function PhotoGrid({
  photos,
  label,
  eager = false,
}: {
  photos: Photo[];
  label: string;
  /** Load the first few straight away, when the grid starts near the top. */
  eager?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul aria-label={label} className="gutter-tight columns-1 gap-3 sm:columns-2 md:gap-5 lg:columns-3 min-[2200px]:columns-4">
        {photos.map((photo, index) => (
          <li key={photo.src.src} className="mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              data-cursor="Open"
              aria-label={`Open photo: ${photo.alt}`}
              onClick={() => setOpen(index)}
              className="block w-full overflow-hidden"
            >
              <Image
                src={photo.src}
                alt=""
                placeholder="blur"
                loading={eager && index < 3 ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full brightness-85 transition-[scale,filter] duration-1000 ease-out-expo hover:scale-104 hover:brightness-105"
              />
            </button>
          </li>
        ))}
      </ul>
      <PhotoViewer photos={photos} index={open} onIndexChange={setOpen} />
    </>
  );
}
