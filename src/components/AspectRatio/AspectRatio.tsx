import * as React from 'react';
import { aspectRatioWrapperStyles, contentBase } from './AspectRatio.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type AspectRatioSlot = 'base' | 'content';

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<AspectRatioSlot>;
}

export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  ({ ratio = 16 / 9, children, className, classNames, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="base"
        className={aspectRatioWrapperStyles(cn(classNames?.base, className))}
        style={{ paddingBottom: `${(1 / ratio) * 100}%` }}
        {...props}
      >
        <div data-slot="content" className={cn(contentBase, classNames?.content)}>{children}</div>
      </div>
    );
  }
);

AspectRatio.displayName = 'AspectRatio';
