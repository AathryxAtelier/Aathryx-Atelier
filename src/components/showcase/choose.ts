import { type RefObject, useEffect } from "react";

/** Long enough that a mouse crossing the choices on its way elsewhere changes nothing. */
const HOVER_DELAY = 110;

// There is only ever one mouse, so one timer does for every choice on the page.
let hover: ReturnType<typeof setTimeout> | undefined;
let mouse = { x: -1, y: -1 };

/**
 * Handlers for one choice in a list: resting the mouse on it or reaching it
 * with the keyboard picks it, and arrow keys move to the one beside it. The
 * pick stays when the mouse leaves. Taps are left to the button's own click.
 * Only a mouse that really moves counts, not a choice sliding under a still one.
 */
export const choice = (pick: () => void) => ({
  onPointerMove({ pointerType, clientX: x, clientY: y }: React.PointerEvent) {
    if (pointerType !== "mouse" || (x === mouse.x && y === mouse.y)) return;
    mouse = { x, y };
    hover ??= setTimeout(() => {
      hover = undefined;
      pick();
    }, HOVER_DELAY);
  },
  onPointerLeave() {
    clearTimeout(hover);
    hover = undefined;
  },
  onFocus(event: React.FocusEvent) {
    if (event.currentTarget.matches(":focus-visible")) pick();
  },
  onKeyDown: moveBetween,
});

/** Arrow keys move the focus to the button in the next or previous list item. */
function moveBetween(event: React.KeyboardEvent) {
  const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
  if (!forward && event.key !== "ArrowLeft" && event.key !== "ArrowUp") return;
  const item = event.currentTarget.closest("li");
  const beside = forward ? item?.nextElementSibling : item?.previousElementSibling;
  event.preventDefault();
  beside?.querySelector("button")?.focus();
}

let touchStart = 0;

/** Sideways swipes on the big picture. Needs `touch-pan-y` on the same element. */
export const swipe = (step: (direction: 1 | -1) => void) => ({
  onPointerDown(event: React.PointerEvent) {
    touchStart = event.clientX;
  },
  onPointerUp(event: React.PointerEvent) {
    const travel = event.clientX - touchStart;
    if (event.pointerType !== "mouse" && Math.abs(travel) > 40) step(travel < 0 ? 1 : -1);
  },
});

/** Scrolls a strip sideways, just far enough to show the chosen item whole. */
export function useKeepInView(strip: RefObject<HTMLElement | null>, active: number) {
  useEffect(() => {
    const box = strip.current;
    const item = box?.children[active];
    if (!box || !item || box.scrollWidth <= box.clientWidth) return;
    const outer = box.getBoundingClientRect();
    const inner = item.getBoundingClientRect();
    const margin = 24;
    const before = inner.left - outer.left - margin;
    const after = inner.right - outer.right + margin;
    if (before < 0) box.scrollBy({ left: before, behavior: "smooth" });
    else if (after > 0) box.scrollBy({ left: after, behavior: "smooth" });
  }, [strip, active]);
}
