"use client";
import * as React from 'react';
import type { SlotClassNames } from '../../utils/slots';
import {
  carouselViewportStyles,
  carouselContainerStyles,
  carouselItemStyles,
  carouselControlsStyles,
  carouselButtonStyles,
  carouselDotStyles,
} from './Carousel.styles';
import { cn } from '../../utils/cn';

export type CarouselSlot =
  | 'base' | 'viewport' | 'track' | 'slide' | 'controls' | 'prev' | 'next' | 'dots' | 'dot';

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<CarouselSlot>;
  children: React.ReactNode;
  autoPlay?: boolean;
  interval?: number;
  showControls?: boolean;
  showDots?: boolean;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ children, autoPlay, interval = 4000, showControls = true, showDots = true, className, classNames, ...props }, ref) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const items = React.Children.toArray(children);
    const total = items.length;
    const timerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

    const goTo = React.useCallback(
      (index: number) => setCurrentIndex(Math.max(0, Math.min(index, total - 1))),
      [total]
    );

    const next = React.useCallback(() => setCurrentIndex((i) => (i + 1) % total), [total]);
    const prev = React.useCallback(() => setCurrentIndex((i) => (i - 1 + total) % total), [total]);

    React.useEffect(() => {
      if (autoPlay && total > 1) {
        timerRef.current = setInterval(next, interval);
      }
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }, [autoPlay, interval, total, next]);

    return (
      // A carousel with only mouse controls is unusable from the keyboard.
      // role="region" + roledescription is the carousel pattern's wrapper.
      <div
        ref={ref}
        role="region"
        aria-roledescription="carousel"
        aria-label={props['aria-label'] ?? 'Carousel'}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
          else if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
          else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
          else if (e.key === 'End') { e.preventDefault(); goTo(total - 1); }
        }}
        data-slot="base"
        className={cn('w-full focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70', classNames?.base, className)}
        {...props}
      >
        <div data-slot="viewport" className={cn(carouselViewportStyles(), classNames?.viewport)}>
          <div
            data-slot="track"
            className={cn(carouselContainerStyles(), classNames?.track)}
            style={{ transform: `translateX(-${currentIndex * 100}%)`, transition: 'transform 0.3s ease-out' }}
          >
            {items.map((child, i) => (
              <div key={i} data-slot="slide" className={cn(carouselItemStyles(), classNames?.slide)}>
                {child}
              </div>
            ))}
          </div>
        </div>

        {(showControls || showDots) && (
          <div data-slot="controls" className={cn(carouselControlsStyles(), classNames?.controls)}>
            {showControls && (
              <button data-slot="prev" className={cn(carouselButtonStyles(), classNames?.prev)} onClick={prev} disabled={total <= 1} aria-label="Previous slide">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                  <path d="M8.84182 3.13514C9.04327 3.32412 9.05348 3.64042 8.86458 3.84196L5.43521 7.49991L8.86458 11.1579C9.05348 11.3594 9.04327 11.6757 8.84182 11.8647C8.64036 12.0537 8.32407 12.0537 8.13517 11.842L4.38517 7.84196C4.20492 7.64955 4.20492 7.35027 4.38517 7.15786L8.13517 3.15786C8.32407 2.95632 8.64036 2.9461 8.84182 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                </svg>
              </button>
            )}

            {showDots && (
              <div data-slot="dots" className={cn('flex items-center gap-1.5', classNames?.dots)}>
                {items.map((_, i) => (
                  <button
                    key={i}
                    data-slot="dot"
                    className={cn(carouselDotStyles({ active: i === currentIndex }), classNames?.dot)}
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            )}

            {showControls && (
              <button data-slot="next" className={cn(carouselButtonStyles(), classNames?.next)} onClick={next} disabled={total <= 1} aria-label="Next slide">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                  <path d="M6.1584 3.13508C6.35985 2.94637 6.67627 2.95642 6.86511 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86511 11.8418C6.67627 12.0433 6.35985 12.0533 6.1584 11.8646C5.95694 11.6759 5.94689 11.3595 6.13561 11.158L9.565 7.49985L6.13561 3.84182C5.94689 3.64036 5.95694 3.32394 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = 'Carousel';
