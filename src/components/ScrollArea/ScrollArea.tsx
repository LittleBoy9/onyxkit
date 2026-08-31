"use client";
import * as React from 'react';
import {
  scrollAreaRootStyles,
  scrollAreaViewportStyles,
} from './ScrollArea.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type ScrollAreaSlot = 'base' | 'viewport';

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'vertical' | 'horizontal' | 'both';
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<ScrollAreaSlot>;
}

export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ orientation = 'vertical', children, className, classNames, ...props }, ref) => {
    const viewportRef = React.useRef<HTMLDivElement>(null);

    return (
      <div
        ref={ref}
        data-slot="base"
        data-veil-scroll-area=""
        className={scrollAreaRootStyles(cn(classNames?.base, className))}
        {...props}
      >
        <div
          ref={viewportRef}
          data-slot="viewport"
          className={cn(scrollAreaViewportStyles(), classNames?.viewport)}
          style={{
            overflowX: orientation === 'horizontal' || orientation === 'both' ? 'auto' : 'hidden',
            overflowY: orientation === 'vertical' || orientation === 'both' ? 'auto' : 'hidden',
          }}
        >
          {children}
        </div>
      </div>
    );
  }
);
ScrollArea.displayName = 'ScrollArea';
