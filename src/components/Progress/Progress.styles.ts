import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const progressTrackVariants = cva(
  'relative w-full overflow-hidden rounded-full bg-veil-surface-elevated',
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

export const progressIndeterminateAnimation = `
@keyframes progress-indeterminate {
  0% { transform: translateX(-100%) scaleX(0.3); }
  50% { transform: translateX(0%) scaleX(0.5); }
  100% { transform: translateX(100%) scaleX(0.3); }
}
.animate-progress-indeterminate {
  animation: progress-indeterminate 1.5s ease-in-out infinite;
}
`;
