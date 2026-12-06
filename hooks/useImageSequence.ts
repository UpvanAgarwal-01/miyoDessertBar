import { useEffect, useState } from "react";
import { motionValue, type MotionValue } from "framer-motion";

/** The hero film's frames as they arrive. Empty slots are frames still on their way */
export type FrameSequence = {
  frames: (HTMLImageElement | null)[];
  /** Called whenever a frame arrives. Returns an unsubscribe */
  subscribe: (onFrame: () => void) => () => void;
};

/** Screens narrower than Tailwind's `md` breakpoint get the still hero instead of the film */
export const PHONE_QUERY = "(max-width: 767px)";

// Requests in flight at once. Enough to keep the line busy without crowding out the rest of the page
const CONCURRENCY = 6;
// After the first frame, a pass takes every 8th frame (plus the last), so the film can be scrubbed
// end to end after about a dozen downloads. Then the opening, where the visitor starts scrolling,
// fills in completely, and after that the rest of the film: every 4th, 2nd, then every frame
const FIRST_STRIDE = 8;

function createSequence(count: number) {
  const listeners = new Set<() => void>();
  const sequence: FrameSequence = {
    frames: new Array(count).fill(null),
    subscribe: (onFrame) => {
      listeners.add(onFrame);
      return () => {
        listeners.delete(onFrame);
      };
    },
  };
  return { sequence, notify: () => listeners.forEach((fn) => fn()) };
}

function loadOrder(count: number, opening: number) {
  const order: number[] = [];
  const queued = new Set<number>();
  const add = (i: number) => {
    if (!queued.has(i)) {
      queued.add(i);
      order.push(i);
    }
  };
  for (let i = 0; i < count; i += FIRST_STRIDE) add(i);
  add(count - 1);
  const openingEnd = Math.ceil(count * opening);
  for (let i = 0; i < openingEnd; i++) add(i);
  for (let stride = FIRST_STRIDE / 2; stride >= 1; stride /= 2) {
    for (let i = 0; i < count; i += stride) add(i);
  }
  return { order };
}

/** Where frame `index` (0-based) of the film lives */
export const frameSrc = (sequencePath: string, index: number) =>
  `${sequencePath}/frame-${String(index + 1).padStart(3, "0")}.webp`;

// Resolves once the page itself has finished loading, so the film never competes with it
const pageLoaded = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", () => resolve(), { once: true });
  });

/**
 * Loads the hero film without holding the page hostage: `ready` turns true as soon as the first
 * frame is in (the page already shows it as a plain image, so it's usually instant), and the rest
 * of the film arrives once the page has finished loading, at low priority.
 * Progress is a motion value, so the loader can follow it without re-rendering the page.
 */
export function useImageSequence(frameCount: number, sequencePath: string, opening = 0.3) {
  const [{ sequence, notify }] = useState(() => createSequence(frameCount));
  const [progress] = useState<MotionValue<number>>(() => motionValue(0));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Phones get a still hero instead of the film, so there's nothing to load
    if (window.matchMedia(PHONE_QUERY).matches) {
      progress.set(1);
      setReady(true);
      return;
    }
    let cancelled = false;
    const { order } = loadOrder(frameCount, opening);
    let next = 1; // order[0] is the first frame, loaded on its own below

    const load = async (index: number, early: boolean) => {
      const img = new Image();
      img.decoding = "async";
      img.setAttribute("fetchpriority", early ? "high" : "low");
      img.src = frameSrc(sequencePath, index);
      try {
        // Decode before it's used, so drawing it during a scroll doesn't stall on the decode
        await img.decode();
        if (cancelled) return;
        sequence.frames[index] = img;
        notify();
      } catch {
        // A frame that fails to load is skipped: the canvas shows its nearest neighbour instead
      }
    };

    const worker = async () => {
      while (!cancelled && next < order.length) await load(order[next++], false);
    };

    (async () => {
      await load(order[0], true);
      if (cancelled) return;
      progress.set(1);
      setReady(true);
      await pageLoaded();
      if (cancelled) return;
      for (let i = 0; i < CONCURRENCY; i++) worker();
    })();

    return () => {
      cancelled = true;
    };
  }, [frameCount, sequencePath, opening, sequence, notify, progress]);

  return { sequence, progress, ready };
}
