import { useEffect, useRef, useState } from 'react';

function skipAnimation() {
  return (
    typeof IntersectionObserver === 'undefined' ||
    (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
}

/** Counts from 0 to `end` once the element enters the viewport. */
export function useCountUp(end: number, duration = 1400) {
  const ref = useRef<HTMLSpanElement>(null);
  // Start at the final value when we won't animate, so nothing has to be
  // written from inside the effect.
  const [value, setValue] = useState(() => (skipAnimation() ? end : 0));

  useEffect(() => {
    const el = ref.current;
    if (!el || skipAnimation()) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          // easeOutExpo
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          setValue(Math.round(end * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return { ref, value };
}
