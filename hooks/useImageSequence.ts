import { useEffect, useState } from "react";
import { motionValue, type MotionValue } from "framer-motion";

/** The hero film's frames as they arrive. Empty slots are frames still on their way */
export type FrameSequence = {
  frames: (HTMLImageElement | null)[];
  /** Called whenever a frame arrives. Returns an unsubscribe */
  subscribe: (onFrame: () => void) => () => void;
};

// Requests in flight at once. Enough to keep the line busy without crowding out the rest of the page
const CONCURRENCY = 6;
// The first pass takes every 8th frame (plus the last), so the film can be scrubbed end to end
// after about 16 downloads. Later passes fill in every 4th, 2nd, then every frame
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

function loadOrder(count: number) {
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
  const firstPass = order.length;
  for (let stride = FIRST_STRIDE / 2; stride >= 1; stride /= 2) {
    for (let i = 0; i < count; i += stride) add(i);
  }
  return { order, firstPass };
}

/**
 * Loads the hero film without holding the page hostage: `ready` turns true once the first pass is in,
 * and the remaining frames keep arriving in the background at low priority.
 * Progress is a motion value, so the loader can follow it without re-rendering the page.
 */
export function useImageSequence(frameCount: number, sequencePath: string) {
  const [{ sequence, notify }] = useState(() => createSequence(frameCount));
  const [progress] = useState<MotionValue<number>>(() => motionValue(0));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const { order, firstPass } = loadOrder(frameCount);
    let next = 0;
    let firstPassDone = 0;

    const load = async (index: number, early: boolean) => {
      const img = new Image();
      img.decoding = "async";
      if (!early) img.setAttribute("fetchpriority", "low");
      img.src = `${sequencePath}/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;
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
      while (!cancelled && next < order.length) {
        const position = next++;
        const early = position < firstPass;
        await load(order[position], early);
        if (cancelled || !early) continue;
        firstPassDone++;
        progress.set(firstPassDone / firstPass);
        if (firstPassDone === firstPass) setReady(true);
      }
    };

    for (let i = 0; i < CONCURRENCY; i++) worker();
    return () => {
      cancelled = true;
    };
  }, [frameCount, sequencePath, sequence, notify, progress]);

  return { sequence, progress, ready };
}
