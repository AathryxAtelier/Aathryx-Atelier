"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/logo";
import { type Film, filmPoster, filmSize, filmSrc } from "@/data/films";
import { whatsappLink } from "@/data/site";

/** Plays a film full screen, with sound. Esc, Close or the dark area leaves. */
export function FilmViewer({
  films,
  index,
  onIndexChange,
}: {
  films: Film[];
  /** Film to play, or null when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const film = index === null ? null : films[index];
  const isOpen = film !== null;

  useEffect(() => {
    if (isOpen && !dialog.current?.open) dialog.current?.showModal();
  }, [isOpen]);

  // Pages stay mounted after navigation, so close when this one is hidden.
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  function step(direction: 1 | -1) {
    if (index !== null) onIndexChange((index + direction + films.length) % films.length);
  }

  return (
    <dialog
      ref={dialog}
      aria-label={film?.title ?? "Film"}
      data-lenis-prevent
      onClose={() => onIndexChange(null)}
      onClick={(event) => {
        if ((event.target as Element).hasAttribute("data-dismiss")) dialog.current?.close();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-ink text-bone motion-safe:open:animate-fade"
    >
      {film && (
        <div
          className="flex h-full flex-col bg-[radial-gradient(ellipse_at_50%_45%,color-mix(in_srgb,var(--film)_30%,transparent),transparent_70%)]"
          style={{ "--film": film.light } as React.CSSProperties}
        >
          <div className="flex items-center justify-between gutter pt-[max(1rem,env(safe-area-inset-top))] pb-4 md:py-6 short:py-3">
            <p className="text-sm">
              <strong className="font-semibold">{film.title}</strong>{" "}
              <span className="text-muted">{film.kind}</span>
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => dialog.current?.close()}
              className="-m-3 p-3 text-sm"
            >
              Close
            </button>
          </div>

          <div data-dismiss className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center gutter-tight">
            <video
              key={film.slug}
              src={filmSrc(film)}
              poster={filmPoster(film)}
              {...filmSize(film)}
              controls
              autoPlay
              playsInline
              className="h-auto max-h-full w-auto max-w-full shadow-[0_0_140px_10px_color-mix(in_srgb,var(--film)_35%,transparent)]"
            />
          </div>

          <div className="flex items-center justify-between gap-4 gutter pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm md:pt-6 md:pb-6 short:pt-3 short:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={() => step(-1)} className="-m-3 p-3">
              ← Previous
            </button>
            <a
              href={whatsappLink(
                `Hi Aathryx Atelier! I just watched "${film.title}". I'd like something like it for my brand.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-bone px-4 py-2.5 font-medium text-ink transition-colors hover:bg-(--film)"
            >
              <WhatsAppIcon className="size-5" />
              <span className="sm:hidden">Like this</span>
              <span className="hidden sm:inline">I want one like this</span>
            </a>
            <button type="button" onClick={() => step(1)} className="-m-3 p-3">
              Next →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
