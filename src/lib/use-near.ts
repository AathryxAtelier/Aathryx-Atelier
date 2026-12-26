import { type RefObject, useEffect, useState } from "react";

/** True once an element is within about a screen and a half, and from then on. */
export function useNear(ref: RefObject<Element | null>) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near || !ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: "150% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [near, ref]);

  return near;
}
