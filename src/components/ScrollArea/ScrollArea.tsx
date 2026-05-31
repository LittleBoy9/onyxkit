"use client";
import * as React from 'react';
import {
  scrollAreaRootStyles,
  scrollAreaViewportStyles,
} from './ScrollArea.styles';

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'vertical' | 'horizontal' | 'both';
}

export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ orientation = 'vertical', children, className, ...props }, ref) => {
    const viewportRef = React.useRef<HTMLDivElement>(null);

    return (
      <div ref={ref} className={scrollAreaRootStyles(className)} {...props}>
        <div
          ref={viewportRef}
          className={scrollAreaViewportStyles()}
          style={{
            overflowX: orientation === 'horizontal' || orientation === 'both' ? 'auto' : 'hidden',
            overflowY: orientation === 'vertical' || orientation === 'both' ? 'auto' : 'hidden',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255,255,255,0.1) transparent',
          }}
        >
          {children}
        </div>
        <ScrollAreaStyles />
      </div>
    );
  }
);
ScrollArea.displayName = 'ScrollArea';

function ScrollAreaStyles() {
  return (
    <style>{`
      [data-scroll-area] ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      [data-scroll-area] ::-webkit-scrollbar-track {
        background: transparent;
      }
      [data-scroll-area] ::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,0.1);
        border-radius: 3px;
      }
      [data-scroll-area] ::-webkit-scrollbar-thumb:hover {
        background: rgba(255,255,255,0.2);
      }
    `}</style>
  );
}
