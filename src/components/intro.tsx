"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createContext, use, useState } from "react";

const IntroAd = dynamic(() => import("@/components/intro-ad").then((module) => module.IntroAd));

const IntroContext = createContext(true);

/** True once the opening ad has cleared and the page may start moving. */
export const useIntroDone = () => use(IntroContext);

/**
 * Lives in the root layout, so the ad plays on a fresh load of the home page.
 * Moving between pages opens an iris instead.
 */
export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [moved, setMoved] = useState(false);

  if (!moved && pathname !== firstPath) setMoved(true);

  return (
    <IntroContext value={done}>
      {children}
      {pathname === "/" && !done && !moved && <IntroAd onDone={() => setDone(true)} />}
      {moved && <div key={pathname} aria-hidden className="iris" />}
    </IntroContext>
  );
}
