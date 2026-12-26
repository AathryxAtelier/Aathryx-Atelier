"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { Photo } from "@/data/photos";

/**
 * Full-screen viewer. Arrow keys and the buttons step through the photos;
 * Esc, Close or the dark area around the photo leaves.
 */
export function PhotoViewer({
  photos,
  index,
  onIndexChange,
}: {
  photos: Photo[];
  /** Photo to show, or null when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const photo = isOpen ? photos[index] : null;

  useEffect(() => {
    if (isOpen && !dialog.current?.open) dialog.current?.showModal();
  }, [isOpen]);

  // Pages stay mounted after navigation, so close when this one is hidden.
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  function step(direction: 1 | -1) {
    if (index !== null) onIndexChange((index + direction + photos.length) % photos.length);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      data-lenis-prevent
      onClose={() => onIndexChange(null)}
      onClick={(event) => {
        if ((event.target as Element).hasAttribute("data-dismiss")) dialog.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-ink text-bone motion-safe:open:animate-fade"
    >
      {photo && index !== null && (
        <div className="flex h-full flex-col text-sm">
          <div className="flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
            <p aria-live="polite">
              {photo.title && <strong className="mr-2 font-semibold">{photo.title}</strong>}
              <span className="text-muted">
                {index + 1} of {photos.length}
              </span>
            </p>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} className="-m-3 p-3">
              Close
            </button>
          </div>

          <div data-dismiss className="relative grid min-h-0 flex-1 place-items-center px-3 md:px-10">
            <Image
              key={photo.src.src}
              src={photo.src}
              alt={photo.alt}
              loading="eager"
              placeholder="blur"
              sizes="100vw"
              className="h-auto max-h-full w-auto max-w-full object-contain [--rise:20px] motion-safe:animate-rise"
            />
          </div>

          <div className="flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
            <button type="button" onClick={() => step(-1)} className="-m-3 p-3">
              ← Previous
            </button>
            <button type="button" onClick={() => step(1)} className="-m-3 p-3">
              Next →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
