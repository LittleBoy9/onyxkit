"use client";
import * as React from 'react';
import { resizablePanelStyles, resizableHandleStyles, resizableHandleDotStyles } from './Resizable.styles';
import { cn } from '../../utils/cn';

export interface ResizablePanelGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
}

export const ResizablePanelGroup = React.forwardRef<HTMLDivElement, ResizablePanelGroupProps>(
  ({ orientation = 'horizontal', children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          resizablePanelStyles(),
          orientation === 'horizontal' ? 'flex-row' : 'flex-col',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
ResizablePanelGroup.displayName = 'ResizablePanelGroup';

export interface ResizablePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultSize?: number;
  minSize?: number;
}

export const ResizablePanel = React.forwardRef<HTMLDivElement, ResizablePanelProps>(
  ({ defaultSize = 50, minSize = 10, children, className, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('overflow-auto', className)}
        style={{ flex: `1 1 ${defaultSize}%`, minWidth: `${minSize}%`, minHeight: `${minSize}%`, ...style }}
        {...props}
      >
        {children}
      </div>
    );
  }
);
ResizablePanel.displayName = 'ResizablePanel';

export interface ResizableHandleProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
}

export const ResizableHandle = React.forwardRef<HTMLDivElement, ResizableHandleProps>(
  ({ orientation = 'horizontal', className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={resizableHandleStyles({ orientation, className })}
        {...props}
      >
        <div className={resizableHandleDotStyles({ orientation })} />
      </div>
    );
  }
);
ResizableHandle.displayName = 'ResizableHandle';
