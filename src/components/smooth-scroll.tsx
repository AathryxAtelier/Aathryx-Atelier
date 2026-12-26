"use client";

import gsap from "gsap";
import Lenis from "lenis";
import { useEffect } from "react";
import { useIntroDone } from "@/components/intro";

let lenis: Lenis | null = null;

/** Scrolls the page by or to a position, through Lenis when it is running. */
export function scrollPage(top: number, { immediate = false } = {}) {
  if (lenis) lenis.scrollTo(top, { immediate, duration: 1.2 });
  else {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: immediate || still ? "instant" : "smooth" });
  }
}

/** Eases wheel scrolling on the home page, and holds it still for the intro. */
export function SmoothScroll() {
  const introDone = useIntroDone();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ autoRaf: false });
    const raf = (time: number) => instance.raf(time * 1000);

    if (!introDone) instance.stop();
    lenis = instance;
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      lenis = null;
    };
  }, [introDone]);

  return null;
}
