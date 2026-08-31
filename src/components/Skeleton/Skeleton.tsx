import * as React from 'react';
import {
  skeletonVariants,
  type SkeletonShape,
  type SkeletonAnimation,
} from './Skeleton.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type { SkeletonShape, SkeletonAnimation } from './Skeleton.styles';

export type SkeletonSlot = 'base' | 'line';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: SkeletonShape;
  animation?: SkeletonAnimation;
  /**
   * Render a stack of text lines instead of a single block. The last line is
   * shortened so the paragraph reads as text rather than a slab.
   */
  lines?: number;
  /** Convenience for a one-off size; a number is treated as px. */
  width?: number | string;
  height?: number | string;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<SkeletonSlot>;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      shape = 'rectangle',
      animation = 'pulse',
      lines,
      width,
      height,
      className,
      classNames,
      style,
      ...props
    },
    ref
  ) => {
    const sizing = { width, height, ...style };

    if (lines && lines > 1) {
      return (
        <div
          ref={ref}
          data-slot="base"
          role="status"
          aria-busy="true"
          aria-live="polite"
          className={cn('flex w-full flex-col gap-2', classNames?.base, className)}
          style={style}
          {...props}
        >
          {Array.from({ length: lines }, (_, i) => (
            <span
              key={i}
              data-slot="line"
              className={cn(
                skeletonVariants({ shape: 'text', animation }),
                // a shorter final line reads as the end of a paragraph
                i === lines - 1 && 'w-3/5',
                classNames?.line
              )}
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        data-slot="base"
        role="status"
        aria-busy="true"
        aria-live="polite"
        className={cn(skeletonVariants({ shape, animation }), classNames?.base, className)}
        style={sizing}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';
