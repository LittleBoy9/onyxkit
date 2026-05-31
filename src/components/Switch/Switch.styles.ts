import { cva, type VariantProps } from 'class-variance-authority';

export const switchTrackVariants = cva(
  'peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:cursor-not-allowed disabled:opacity-40',
  {
    variants: {
      size: {
        sm: 'h-5 w-9',
        md: 'h-6 w-11',
      },
      checked: {
        true: 'bg-veil-accent',
        false: 'bg-veil-surface-elevated hover:bg-veil-surface-elevated',
      },
    },
    defaultVariants: {
      size: 'md',
      checked: false,
    },
  }
);

export type SwitchSize = VariantProps<typeof switchTrackVariants>['size'];

export const switchThumbVariants = cva(
  'pointer-events-none block rounded-full bg-veil-text-primary shadow-lg ring-0 transition-transform duration-200',
  {
    variants: {
      size: {
        sm: 'h-4 w-4 data-[state=checked]:translate-x-4',
        md: 'h-5 w-5 data-[state=checked]:translate-x-5',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export const labelBase = 'text-sm text-veil-text-secondary cursor-pointer select-none';
export const wrapperBase = 'inline-flex items-center gap-2.5';
