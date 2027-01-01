"use client";

import { type ReactNode, useState } from "react";

interface Layer {
  id: string;
  node: ReactNode;
}

/**
 * Shows one picture at a time. A new one arrives over the old one, which stays
 * underneath until the change is finished, so the screen is never empty.
 */
export function Layers({ id, enter, children }: { id: string; enter: string; children: ReactNode }) {
  const [shown, setShown] = useState(id);
  const [latest, setLatest] = useState<Layer>({ id, node: children });
  const [before, setBefore] = useState<Layer | null>(null);

  if (id !== shown) {
    setShown(id);
    setBefore(latest);
    setLatest({ id, node: children });
  }

  return (
    <>
      {before && before.id !== id && (
        <div key={before.id} aria-hidden className="absolute inset-0">
          {before.node}
        </div>
      )}
      <div
        key={id}
        onAnimationEnd={() => setBefore(null)}
        className={`absolute inset-0 ${before ? enter : ""}`}
      >
        {children}
      </div>
    </>
  );
}
