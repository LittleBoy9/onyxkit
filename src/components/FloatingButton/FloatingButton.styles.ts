import { cva, type VariantProps } from '../../utils/cva';

/**
 * Edge offset comes through a custom property rather than a Tailwind scale so
 * consumers can pass any pixel value without the class being purged.
 */
export const floatingButtonVariants = cva(
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium shadow-onyx-overlay transition-all duration-onyx-base focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-50 active:scale-95',
  {
    variants: {
      variant: {
        primary: 'bg-onyx-accent text-onyx-accent-ink hover:bg-onyx-accent-hover',
        secondary:
          'bg-onyx-accent-secondary text-onyx-accent-ink hover:brightness-110',
        surface:
          'border border-onyx-border bg-onyx-surface/90 text-onyx-text-secondary backdrop-blur-sm hover:bg-onyx-surface-elevated hover:text-onyx-text-primary',
        danger: 'bg-onyx-danger text-onyx-accent-ink hover:brightness-110',
      },
      size: {
        sm: 'h-10 w-10 text-sm [&_svg]:h-4 [&_svg]:w-4',
        md: 'h-14 w-14 text-base [&_svg]:h-5 [&_svg]:w-5',
        lg: 'h-16 w-16 text-lg [&_svg]:h-6 [&_svg]:w-6',
      },
      /** An extended FAB sizes to its label instead of staying square. */
      extended: {
        true: 'w-auto px-5',
        false: '',
      },
      position: {
        'bottom-right': 'fixed z-40 right-[var(--onyx-fab-offset)] bottom-[var(--onyx-fab-offset)]',
        'bottom-left': 'fixed z-40 left-[var(--onyx-fab-offset)] bottom-[var(--onyx-fab-offset)]',
        'bottom-center':
          'fixed z-40 left-1/2 -translate-x-1/2 bottom-[var(--onyx-fab-offset)]',
        'top-right': 'fixed z-40 right-[var(--onyx-fab-offset)] top-[var(--onyx-fab-offset)]',
        'top-left': 'fixed z-40 left-[var(--onyx-fab-offset)] top-[var(--onyx-fab-offset)]',
        /** Sits in normal flow — for embedding inside a card or a toolbar. */
        static: 'relative',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      extended: false,
      position: 'bottom-right',
    },
  }
);

export type FloatingButtonVariant = NonNullable<
  VariantProps<typeof floatingButtonVariants>['variant']
>;
export type FloatingButtonSize = NonNullable<VariantProps<typeof floatingButtonVariants>['size']>;
export type FloatingButtonPosition = NonNullable<
  VariantProps<typeof floatingButtonVariants>['position']
>;

/* ─── speed dial ─── */

export const dialWrapperBase = 'fixed z-40 flex flex-col items-center';

export const dialWrapperPositions: Record<string, string> = {
  'bottom-right': 'right-[var(--onyx-fab-offset)] bottom-[var(--onyx-fab-offset)] items-end',
  'bottom-left': 'left-[var(--onyx-fab-offset)] bottom-[var(--onyx-fab-offset)] items-start',
  'bottom-center': 'left-1/2 -translate-x-1/2 bottom-[var(--onyx-fab-offset)] items-center',
  'top-right': 'right-[var(--onyx-fab-offset)] top-[var(--onyx-fab-offset)] items-end',
  'top-left': 'left-[var(--onyx-fab-offset)] top-[var(--onyx-fab-offset)] items-start',
  static: 'relative items-end',
};

/** Actions stack away from the button, so a top-anchored dial opens downward. */
export const dialListBase = 'flex flex-col gap-3';
export const dialListDown = 'order-last mt-3 flex-col';
export const dialListUp = 'order-first mb-3 flex-col-reverse';

export const dialActionBase =
  'flex items-center gap-3 transition-all duration-onyx-base';

export const dialActionHiddenBase = 'pointer-events-none translate-y-1 opacity-0';

export const dialActionButtonBase =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-onyx-border bg-onyx-surface-elevated text-onyx-text-secondary shadow-onyx-overlay transition-colors hover:bg-onyx-surface hover:text-onyx-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-40 [&_svg]:h-4 [&_svg]:w-4';

export const dialActionLabelBase =
  'whitespace-nowrap rounded-onyx border border-onyx-border bg-onyx-surface-elevated px-2.5 py-1 text-[13px] text-onyx-text-primary shadow-onyx-overlay';

export const dialBackdropBase = 'fixed inset-0 z-30 bg-onyx-overlay/40 backdrop-blur-[1px]';

export const badgeBase =
  'absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-onyx-danger px-1 text-[11px] font-semibold leading-none text-onyx-accent-ink ring-2 ring-onyx-ink';
