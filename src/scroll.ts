import { setSectionHash } from "./hashPanel";

// Height reserved for the floating header when scrolling to a section.
export const HEADER_OFFSET = 88;

const STOP_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
const MAX_FOLLOW_MS = 6000;

let cancelCurrent: (() => void) | null = null;

/**
 * Scrolls to a section, or to `targetId` inside it once it has loaded.
 * Sections load lazily and grow while we scroll, so keep re-aiming until the
 * page settles on the target. Any user input hands the scroll back to them.
 */
export function scrollToSection(id: string, targetId?: string) {
  if (!document.getElementById(id)) return;
  cancelCurrent?.();
  setSectionHash(id);

  const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const targetTop = () => {
    const element = (targetId && document.getElementById(targetId)) || document.getElementById(id);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const top = element ? element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET : window.scrollY;
    return Math.max(0, Math.min(top, max));
  };

  let frame = 0;
  let lastTarget = targetTop();
  let lastY = window.scrollY;
  let stillSince = performance.now();
  const startedAt = stillSince;

  const stop = () => {
    cancelAnimationFrame(frame);
    STOP_EVENTS.forEach((event) => window.removeEventListener(event, stop));
    if (cancelCurrent === stop) cancelCurrent = null;
  };
  cancelCurrent = stop;
  STOP_EVENTS.forEach((event) => window.addEventListener(event, stop, { passive: true }));

  window.scrollTo({ top: lastTarget, behavior });

  const follow = () => {
    const now = performance.now();
    const next = targetTop();
    if (Math.abs(window.scrollY - lastY) > 0.5) {
      lastY = window.scrollY;
      stillSince = now;
    }
    const isStill = now - stillSince > 200;
    const isOff = Math.abs(next - window.scrollY) > 2;

    if (Math.abs(next - lastTarget) > 2 || (isStill && isOff)) {
      lastTarget = next;
      stillSince = now;
      window.scrollTo({ top: next, behavior });
    }
    // Wait a moment on the target: lazy content may still push it down.
    if (now - startedAt > MAX_FOLLOW_MS || (!isOff && now - stillSince > 900)) return stop();
    frame = requestAnimationFrame(follow);
  };
  frame = requestAnimationFrame(follow);
}

/** "Contacto" opens on the contact card, not on the FAQ that precedes it on mobile. */
export const scrollToContact = () => scrollToSection("contacto", "hablemos");
