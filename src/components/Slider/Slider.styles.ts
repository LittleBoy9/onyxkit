import { cva, type VariantProps } from 'class-variance-authority';

export const sliderTrackVariants = cva(
  // See Progress: a surface token is invisible as a track in light mode.
  'relative grow rounded-full bg-onyx-text-muted/25',
  {
    variants: {
      orientation: {
        horizontal: 'h-1.5 w-full',
        vertical: 'w-1.5 h-full',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

export const sliderRangeVariants = cva(
  'absolute rounded-full bg-onyx-accent',
  {
    variants: {
      orientation: {
        horizontal: 'h-full',
        vertical: 'w-full bottom-0',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

export type SliderOrientation = VariantProps<typeof sliderTrackVariants>['orientation'];

export const sliderThumbBase =
  'block h-4 w-4 rounded-full bg-onyx-accent-ink border-2 border-onyx-accent shadow-md transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-40 cursor-pointer hover:bg-onyx-accent-ink';

// min-height gives the (invisible, full-size) range input a comfortable
// pointer target while the visible track stays thin and centred.
export const wrapperBase =
  'relative flex w-full touch-none select-none items-center min-h-[20px]';
