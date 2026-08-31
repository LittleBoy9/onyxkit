'use client';

import * as React from 'react';
import {
  scrollToTopVariants,
  ringTrackBase,
  ringProgressBase,
  percentBase,
  type ScrollToTopSize,
  type ScrollToTopPosition,
} from './ScrollToTop.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type { ScrollToTopSize, ScrollToTopPosition } from './ScrollToTop.styles';

export type ScrollToTopSlot = 'base' | 'ring' | 'ringTrack' | 'ringProgress' | 'icon' | 'percent';

export interface ScrollToTopProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Scroll distance, in px, before the button appears. */
  threshold?: number;
  size?: ScrollToTopSize;
  position?: ScrollToTopPosition;
  /** Distance from the viewport edges, in px. */
  offset?: number;
  /** Ring around the button that fills as the page scrolls. */
  showProgress?: boolean;
  /** Replaces the arrow with the scroll percentage. */
  showPercentage?: boolean;
  /** Custom glyph. Defaults to an upward arrow. */
  icon?: React.ReactNode;
  /** Scrollable element. Defaults to the window. */
  target?: React.RefObject<HTMLElement | null>;
  /** Smooth scrolling. Automatically disabled under prefers-reduced-motion. */
  smooth?: boolean;
  /** Accessible name. */
  label?: string;
  classNames?: SlotClassNames<ScrollToTopSlot>;
}

const RING = { r: 45, c: 2 * Math.PI * 45 };

export const ScrollToTop = React.forwardRef<HTMLButtonElement, ScrollToTopProps>(
  (
    {
      threshold = 400,
      size = 'md',
      position = 'bottom-right',
      offset = 24,
      showProgress = true,
      showPercentage = false,
      icon,
      target,
      smooth = true,
      label = 'Scroll to top',
      className,
      classNames,
      style,
      ...props
    },
    ref
  ) => {
    const [progress, setProgress] = React.useState(0);
    const [scrolled, setScrolled] = React.useState(0);

    React.useEffect(() => {
      const el = target?.current ?? null;

      const read = () => {
        const top = el ? el.scrollTop : window.scrollY;
        const max = el
          ? el.scrollHeight - el.clientHeight
          : document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(top);
        setProgress(max > 0 ? Math.min(1, Math.max(0, top / max)) : 0);
      };

      // rAF-throttled so a fast scroll doesn't queue a render per event
      let frame = 0;
      const onScroll = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => { frame = 0; read(); });
      };

      read(); // the page may already be scrolled on mount (e.g. a hash link)

      const source: HTMLElement | Window = el ?? window;
      source.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      return () => {
        source.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (frame) cancelAnimationFrame(frame);
      };
    }, [target]);

    const scrollToTop = () => {
      const reduced =
        typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = smooth && !reduced ? 'smooth' : 'auto';
      const el = target?.current;
      if (el) el.scrollTo({ top: 0, behavior });
      else window.scrollTo({ top: 0, behavior });
    };

    const visible = scrolled > threshold;
    const percent = Math.round(progress * 100);

    return (
      <button
        ref={ref}
        type="button"
        data-slot="base"
        data-visible={visible || undefined}
        aria-label={label}
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        onClick={scrollToTop}
        style={{ ...style, ['--onyx-stt-offset' as string]: `${offset}px` }}
        className={scrollToTopVariants({
          size,
          position,
          visible,
          className: cn(classNames?.base, className),
        })}
        {...props}
      >
        {showProgress && (
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            data-slot="ring"
            className={cn('absolute inset-0 h-full w-full -rotate-90', classNames?.ring)}
          >
            <circle
              cx="50" cy="50" r={RING.r} fill="none" strokeWidth="6"
              stroke="currentColor"
              data-slot="ringTrack"
              className={cn(ringTrackBase, classNames?.ringTrack)}
            />
            <circle
              cx="50" cy="50" r={RING.r} fill="none" strokeWidth="6"
              stroke="currentColor" strokeLinecap="round"
              strokeDasharray={RING.c}
              strokeDashoffset={RING.c * (1 - progress)}
              data-slot="ringProgress"
              className={cn(ringProgressBase, classNames?.ringProgress)}
            />
          </svg>
        )}

        {showPercentage ? (
          <span data-slot="percent" className={cn(percentBase, classNames?.percent)}>
            {percent}
          </span>
        ) : (
          <span
            data-slot="icon"
            className={cn(
              'relative transition-transform duration-onyx-base group-hover:-translate-y-0.5',
              classNames?.icon
            )}
          >
            {icon ?? (
              <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
                <path
                  d="M12 19V5M5.5 11.5 12 5l6.5 6.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
        )}
      </button>
    );
  }
);
ScrollToTop.displayName = 'ScrollToTop';
