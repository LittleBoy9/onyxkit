import * as React from 'react';
import { aspectRatioWrapperStyles, contentBase } from './AspectRatio.styles';

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number;
}

export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  ({ ratio = 16 / 9, children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={aspectRatioWrapperStyles(className)}
        style={{ paddingBottom: `${(1 / ratio) * 100}%` }}
        {...props}
      >
        <div className={contentBase}>{children}</div>
      </div>
    );
  }
);

AspectRatio.displayName = 'AspectRatio';
