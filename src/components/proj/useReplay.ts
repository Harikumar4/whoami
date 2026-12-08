import { useEffect, useRef, useState } from "react";

/** One step of a replay: optionally typed out character by character, then held for `wait` ms. */
export type Step = { wait: number; type?: string };

/**
 * Plays a list of steps in order and loops. Runs only while on screen;
 * with reduced motion it jumps straight to the finished state.
 * `i` is the current step; `c` is how many characters of it are typed.
 */
export function useReplay(steps: Step[], loopPause = 4500) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ i: 0, c: 0 });
  const [onScreen, setOnScreen] = useState(false);
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !onScreen) return;
    const s = steps[pos.i];
    let next: () => void;
    let delay: number;
    if (!s) {
      next = () => setPos({ i: 0, c: 0 });
      delay = loopPause;
    } else if (s.type && pos.c < s.type.length) {
      next = () => setPos({ i: pos.i, c: pos.c + 1 });
      delay = 35 + Math.random() * 45;
    } else {
      next = () => setPos({ i: pos.i + 1, c: 0 });
      delay = s.wait;
    }
    const t = setTimeout(next, delay);
    return () => clearTimeout(t);
  }, [pos, onScreen, reduce, steps, loopPause]);

  return reduce ? { ref, i: steps.length, c: 0 } : { ref, ...pos };
}
