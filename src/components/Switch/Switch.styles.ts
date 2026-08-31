import { cva, type VariantProps } from 'class-variance-authority';

/**
 * The track is a <label> bound to the visually hidden input, so clicking it
 * toggles. Focus and disabled styling therefore have to come from the input via
 * `peer-*` — `focus-visible:`/`disabled:` on the track itself never fire,
 * because the track is not the focusable or disableable element.
 */
export const switchTrackVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 peer-focus-visible:ring-[1.5px] peer-focus-visible:ring-onyx-accent/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-onyx-ink peer-disabled:cursor-not-allowed peer-disabled:opacity-40',
  {
    variants: {
      size: {
        sm: 'h-5 w-9',
        md: 'h-6 w-11',
      },
      checked: {
        true: 'border-transparent bg-onyx-accent',
        // Derived from the text colour, not a surface token: in light mode
        // --onyx-surface-elevated is #FFFFFF, which put a white thumb on a
        // white track on a white page. Text-derived neutrals invert with the
        // theme, and the border carries the contrast against the background.
        false:
          'border-onyx-text-muted bg-onyx-text-muted/25 hover:bg-onyx-text-muted/40',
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
  'pointer-events-none block rounded-full bg-onyx-accent-ink shadow-md ring-1 ring-onyx-text-muted/40 transition-transform duration-200',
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

export const labelBase = 'text-sm text-onyx-text-secondary cursor-pointer select-none';
export const wrapperBase = 'inline-flex items-center gap-2.5';
