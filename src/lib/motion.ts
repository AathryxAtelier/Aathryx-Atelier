export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const lerp = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

export const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** How far a tall section has scrolled past its sticky screen, 0 to 1. */
export function stickyProgress(section: HTMLElement) {
  const { top, height } = section.getBoundingClientRect();
  const travel = height - window.innerHeight;
  return travel > 0 ? clamp(-top / travel) : 0;
}

/**
 * Calls `frame` on every animation frame, but only while `element` is near the
 * screen. Returns the clean-up.
 */
export function runWhileVisible(
  element: Element,
  frame: (time: number, delta: number) => void,
  onChange?: (visible: boolean) => void,
) {
  let id = 0;
  let last = 0;

  const tick = (time: number) => {
    id = requestAnimationFrame(tick);
    // A long gap means the tab was asleep; don't leap to catch up.
    frame(time / 1000, Math.min((time - last) / 1000, 0.05));
    last = time;
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      cancelAnimationFrame(id);
      if (entry.isIntersecting) {
        last = performance.now();
        id = requestAnimationFrame(tick);
      }
      onChange?.(entry.isIntersecting);
    },
    { rootMargin: "10%" },
  );
  observer.observe(element);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(id);
    onChange?.(false);
  };
}

/**
 * Tells whether a video has shown a new frame since the last time it was asked.
 * Films run at 24 to 30 frames a second, so most screen refreshes have none.
 */
export function watchFrames(video: HTMLVideoElement) {
  let id = 0;
  let fresh = true;
  // Older browsers cannot say, so there every frame counts as new.
  const known = "requestVideoFrameCallback" in video;
  const onFrame = () => {
    fresh = true;
    id = video.requestVideoFrameCallback(onFrame);
  };
  if (known) id = video.requestVideoFrameCallback(onFrame);

  return {
    take() {
      const had = fresh;
      if (known) fresh = false;
      return had;
    },
    stop() {
      if (known) video.cancelVideoFrameCallback(id);
    },
  };
}
