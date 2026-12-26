"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { usePathname } from "next/navigation";
import { createContext, use, useEffect, useRef, useState } from "react";
import { mark } from "@/data/brand";

gsap.registerPlugin(MotionPathPlugin, useGSAP);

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
      {pathname === "/" && !done && !moved && <Intro onDone={() => setDone(true)} />}
      {moved && <div key={pathname} aria-hidden className="iris" />}
    </IntroContext>
  );
}

/** Along the crest of the wave, off the end, and up into place as the orb. */
const ORB_PATH =
  "M0 800 C120 640 160 560 230 520 C400 390 560 420 660 560 C740 670 790 780 900 790 C1010 800 1030 640 870.4 581";

function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLButtonElement>(null);
  const finish = useRef(onDone);
  const [count, setCount] = useState(3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.delayedCall(0, () => finish.current());
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ onComplete: () => finish.current() })
          .call(() => setCount(2), [], 1)
          .call(() => setCount(1), [], 2)
          .call(() => setCount(0), [], 3)
          .from("[data-line]", { opacity: 0, fontStretch: "50%", duration: 0.9, ease: "expo.out" }, 0.1)
          .to("[data-line]", { opacity: 0, fontStretch: "150%", duration: 0.5, ease: "power2.in" }, 1.15)
          .set("[data-orb]", { opacity: 1 }, 1.45)
          .from("[data-orb]", { attr: { r: 0 }, duration: 0.3, ease: "back.out(2)" }, 1.45)
          .fromTo(
            "[data-orb]",
            { motionPath: { path: ORB_PATH, start: 0, end: 0 } },
            { motionPath: { path: ORB_PATH, start: 0, end: 1 }, duration: 1.7, ease: "power2.inOut" },
            1.5,
          )
          .to("[data-orb]", { attr: { r: mark.orb.r }, duration: 1, ease: "power3.inOut" }, 2.2)
          // The orb's light uncovers the wave as it passes, then the sail opens.
          .fromTo("[data-wave]", { attr: { width: 0 } }, { attr: { width: 1000 }, duration: 1.15, ease: "power2.inOut" }, 1.6)
          .fromTo(
            "[data-sail]",
            { scale: 0, opacity: 0, transformOrigin: "100% 100%", rotate: 40 },
            { scale: 1, opacity: 1, rotate: 0, duration: 0.8, ease: "expo.out" },
            2.85,
          )
          .to(root.current, { opacity: 0, duration: 0.7, ease: "power1.inOut" }, 3.6);
      });
    },
    { scope: root },
  );

  useEffect(() => {
    const skip = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        finish.current();
      }
    };
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  return (
    <button
      ref={root}
      type="button"
      data-intro
      aria-label="Skip intro"
      onClick={onDone}
      className="fixed inset-0 z-50 cursor-default overflow-hidden bg-ink motion-reduce:hidden"
    >
      <span
        data-line
        className="headline absolute inset-x-5 top-1/2 -translate-y-1/2 text-center text-[clamp(28px,5.2vw,84px)]"
      >
        Your attention, please.
      </span>

      {/* Same box as the mark in the hero, so one becomes the other. */}
      <svg
        viewBox={`0 0 ${mark.width} ${mark.height}`}
        aria-hidden
        className="hero-mark overflow-visible fill-white"
      >
        <clipPath id="wave-uncovered">
          <rect data-wave x="0" y="-50" width="0" height="1000" />
        </clipPath>
        <path data-sail d={mark.sail} opacity="0" />
        <path d={mark.wave} clipPath="url(#wave-uncovered)" />
        <circle data-orb r="26" opacity="0" />
      </svg>

      <span className="absolute right-0 bottom-[14vh] flex items-center gap-3 border border-r-0 border-white/40 bg-black px-5 py-3 text-sm">
        {count > 0 ? `Skip ad in ${count}` : "Skip ad"}
        <span aria-hidden>▶|</span>
      </span>
    </button>
  );
}
