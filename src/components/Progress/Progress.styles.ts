import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const progressTrackVariants = cva(
  // A track has to contrast with the page. --veil-surface-elevated is
  // #FFFFFF under [data-theme="light"], so the track vanished and only the
  // fill showed. Text-derived neutrals invert with the theme.
  'relative w-full overflow-hidden rounded-full bg-veil-text-muted/25',
  {
    variants: {
      size: {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-3',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export type ProgressSize = VariantProps<typeof progressTrackVariants>['size'];

const indicatorBase = 'h-full w-full flex-1 rounded-full bg-veil-accent transition-all duration-500 ease-out';

export function progressIndicatorStyles({
  indeterminate,
  className,
}: {
  value: number;
  max: number;
  indeterminate?: boolean;
  className?: string;
}): string {
  return cn(
    indicatorBase,
    indeterminate && 'animate-progress-indeterminate origin-left',
    className
  );
}

/*
 * The keyframes for `animate-progress-indeterminate` used to live here as an
 * exported template string that nothing ever injected, so the class emitted no
 * CSS and an indeterminate bar sat perfectly still. They are shipped CSS now —
 * see styles/index.css.
 */
