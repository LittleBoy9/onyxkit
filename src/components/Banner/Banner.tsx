import * as React from 'react';
import { bannerVariants, bannerCloseStyles, type BannerVariant } from './Banner.styles';
export type { BannerVariant } from './Banner.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type BannerSlot = 'base' | 'icon' | 'content' | 'close';



export interface BannerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BannerVariant;
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: React.ReactNode;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<BannerSlot>;
}

export const Banner = React.forwardRef<HTMLDivElement, BannerProps>(
  ({ variant = 'default', dismissible, onDismiss, icon, children, className, classNames, ...props }, ref) => {
    return (
      <div ref={ref} role="alert" data-slot="base" className={bannerVariants({ variant, className: cn(classNames?.base, className) })} {...props}>
        {icon && <span data-slot="icon" className={cn('flex-shrink-0', classNames?.icon)}>{icon}</span>}
        <div data-slot="content" className={cn('flex-1', classNames?.content)}>{children}</div>
        {dismissible && (
          <button
            type="button"
            data-slot="close"
            className={cn(bannerCloseStyles(), classNames?.close)}
            onClick={onDismiss}
            aria-label="Dismiss"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
              <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);
Banner.displayName = 'Banner';
