import { useEffect, useRef } from 'react';

/**
 * Reveals an element the first time it scrolls into view by flipping
 * `data-visible`, which the `.onyx-reveal` class transitions on.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(rootMargin = '-12% 0px') {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof IntersectionObserver === 'undefined' || reduced) {
      return; // leave everything visible
    }

    // Opting in here means the hidden state never applies unless we can undo it.
    el.dataset.revealReady = 'true';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = 'true';
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin, threshold: 0.05 }
    );

    // Reveal the element itself plus any descendants opted in via .onyx-reveal
    const targets = el.classList.contains('onyx-reveal')
      ? [el, ...el.querySelectorAll<HTMLElement>('.onyx-reveal')]
      : [...el.querySelectorAll<HTMLElement>('.onyx-reveal')];

    for (const t of targets) observer.observe(t);
    return () => {
      observer.disconnect();
      delete el.dataset.revealReady;
    };
  }, [rootMargin]);

  return ref;
}
