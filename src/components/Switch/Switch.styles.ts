import { cva, type VariantProps } from 'class-variance-authority';

/**
 * The track is a <label> bound to the visually hidden input, so clicking it
 * toggles. Focus and disabled styling therefore have to come from the input via
 * `peer-*` — `focus-visible:`/`disabled:` on the track itself never fire,
 * because the track is not the focusable or disableable element.
 */
export const switchTrackVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 peer-focus-visible:ring-[1.5px] peer-focus-visible:ring-veil-accent/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-veil-ink peer-disabled:cursor-not-allowed peer-disabled:opacity-40',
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
  'pointer-events-none block rounded-full bg-veil-accent-ink shadow-lg ring-0 transition-transform duration-200',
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
