import * as React from 'react';
import {
  headingStyles,
  textStyles,
  mutedStyles,
  leadStyles,
  smallStyles,
  type HeadingLevel,
  type TextSize,
} from './Typography.styles';
export type { HeadingLevel, TextSize } from './Typography.styles';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as: Tag = 'h2', className, ...props }, ref) => {
    return <Tag ref={ref} className={headingStyles({ as: Tag, className })} {...props} />;
  }
);
Heading.displayName = 'Heading';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  size?: TextSize;
  as?: 'p' | 'span' | 'div' | 'label';
}

export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ as: Tag = 'p', size = 'md', className, ...props }, ref) => {
    // `Tag` is a union of intrinsic elements, so TS demands an *intersection*
    // of their ref types here — not expressible. `any` is the standard escape
    // hatch for a polymorphic ref; the public prop type stays precise.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return <Tag ref={ref as React.Ref<any>} className={textStyles({ size, className })} {...props} />;
  }
);
Text.displayName = 'Text';

export interface MutedProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const Muted = React.forwardRef<HTMLParagraphElement, MutedProps>(
  ({ className, ...props }, ref) => {
    return <p ref={ref} className={mutedStyles(className)} {...props} />;
  }
);
Muted.displayName = 'Muted';

export interface LeadProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const Lead = React.forwardRef<HTMLParagraphElement, LeadProps>(
  ({ className, ...props }, ref) => {
    return <p ref={ref} className={leadStyles(className)} {...props} />;
  }
);
Lead.displayName = 'Lead';

export interface SmallProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const Small = React.forwardRef<HTMLParagraphElement, SmallProps>(
  ({ className, ...props }, ref) => {
    return <small ref={ref} className={smallStyles(className)} {...props} />;
  }
);
Small.displayName = 'Small';
