"use client";
import * as React from 'react';
import type { SlotClassNames } from '../../utils/slots';
import {
  carouselViewportVariants,
  carouselTrackVariants,
  carouselSlideVariants,
  carouselControlsVariants,
  carouselButtonVariants,
  carouselDotsVariants,
  carouselDotVariants,
  type CarouselPlacement,
  type CarouselTransition,
} from './Carousel.styles';
import { cn } from '../../utils/cn';

export type CarouselSlot =
  | 'base' | 'viewport' | 'track' | 'slide' | 'controls' | 'prev' | 'next' | 'dots' | 'dot';

/** Horizontal travel, in px, before a pointer drag counts as a swipe. */
const SWIPE_THRESHOLD = 50;

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<CarouselSlot>;
  children: React.ReactNode;
  autoPlay?: boolean;
  interval?: number;
  showControls?: boolean;
  showDots?: boolean;
  /**
   * Where the arrows and dots sit. `overlay` floats them on the slide;
   * `below` puts them in a row underneath.
   */
  controlsPlacement?: CarouselPlacement;
  /** How slides change — a horizontal slide, or a cross-fade in place. */
  transition?: CarouselTransition;
  /** Advance by dragging or swiping the viewport. */
  swipeable?: boolean;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      children,
      autoPlay,
      interval = 4000,
      showControls = true,
      showDots = true,
      controlsPlacement = 'overlay',
      transition = 'slide',
      swipeable = true,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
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

    /*
     * Swipe. The pointer is captured on down so the matching up still lands here
     * after the finger leaves the viewport — otherwise a drag that ends outside
     * never resolves and the next press starts from a stale origin.
     */
    const dragStart = React.useRef<{ x: number; pointerId: number } | null>(null);
    const canSwipe = swipeable && total > 1;

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canSwipe || e.button !== 0) return;
      dragStart.current = { x: e.clientX, pointerId: e.pointerId };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    };

    const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
      const start = dragStart.current;
      if (!start || start.pointerId !== e.pointerId) return;
      dragStart.current = null;
      e.currentTarget.releasePointerCapture?.(e.pointerId);

      const dx = e.clientX - start.x;
      if (Math.abs(dx) < SWIPE_THRESHOLD) return;
      if (dx < 0) next();
      else prev();
    };

    const overlay = controlsPlacement === 'overlay';

    const prevButton = showControls && (
      <button
        type="button"
        data-slot="prev"
        className={cn(
          carouselButtonVariants({ placement: controlsPlacement, side: 'prev' }),
          classNames?.prev
        )}
        onClick={prev}
        disabled={total <= 1}
        aria-label="Previous slide"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
          <path d="M8.84182 3.13514C9.04327 3.32412 9.05348 3.64042 8.86458 3.84196L5.43521 7.49991L8.86458 11.1579C9.05348 11.3594 9.04327 11.6757 8.84182 11.8647C8.64036 12.0537 8.32407 12.0537 8.13517 11.842L4.38517 7.84196C4.20492 7.64955 4.20492 7.35027 4.38517 7.15786L8.13517 3.15786C8.32407 2.95632 8.64036 2.9461 8.84182 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    );

    const nextButton = showControls && (
      <button
        type="button"
        data-slot="next"
        className={cn(
          carouselButtonVariants({ placement: controlsPlacement, side: 'next' }),
          classNames?.next
        )}
        onClick={next}
        disabled={total <= 1}
        aria-label="Next slide"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
          <path d="M6.1584 3.13508C6.35985 2.94637 6.67627 2.95642 6.86511 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86511 11.8418C6.67627 12.0433 6.35985 12.0533 6.1584 11.8646C5.95694 11.6759 5.94689 11.3595 6.13561 11.158L9.565 7.49985L6.13561 3.84182C5.94689 3.64036 5.95694 3.32394 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    );

    const dots = showDots && (
      <div
        data-slot="dots"
        className={cn(carouselDotsVariants({ placement: controlsPlacement }), classNames?.dots)}
      >
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            data-slot="dot"
            className={cn(carouselDotVariants({ active: i === currentIndex }), classNames?.dot)}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    );

    const controls = (showControls || showDots) && (
      <div
        data-slot="controls"
        className={cn(
          carouselControlsVariants({ placement: controlsPlacement }),
          classNames?.controls
        )}
      >
        {prevButton}
        {dots}
        {nextButton}
      </div>
    );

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
        <div
          data-slot="viewport"
          className={cn(
            carouselViewportVariants({ swipeable: canSwipe }),
            classNames?.viewport
          )}
          onPointerDown={onPointerDown}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            data-slot="track"
            className={cn(carouselTrackVariants({ transition }), classNames?.track)}
            // Only the sliding track moves; the fade variant stacks in place.
            style={
              transition === 'slide'
                ? { transform: `translateX(-${currentIndex * 100}%)` }
                : undefined
            }
          >
            {items.map((child, i) => (
              <div
                key={i}
                data-slot="slide"
                aria-hidden={transition === 'fade' && i !== currentIndex ? true : undefined}
                className={cn(
                  carouselSlideVariants({ transition, active: i === currentIndex }),
                  classNames?.slide
                )}
              >
                {child}
              </div>
            ))}
          </div>

          {overlay && controls}
        </div>

        {!overlay && controls}
      </div>
    );
  }
);

Carousel.displayName = 'Carousel';
