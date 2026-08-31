import { cva, type VariantProps } from '../../utils/cva';

/**
 * Edge offset comes through a custom property rather than a Tailwind scale so
 * consumers can pass any pixel value without the class being purged.
 */
export const floatingButtonVariants = cva(
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium shadow-veil-overlay transition-all duration-veil-base focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-50 active:scale-95',
  {
    variants: {
      variant: {
        primary: 'bg-veil-accent text-veil-accent-ink hover:bg-veil-accent-hover',
        secondary:
          'bg-veil-accent-secondary text-veil-accent-ink hover:brightness-110',
        surface:
          'border border-veil-border bg-veil-surface/90 text-veil-text-secondary backdrop-blur-sm hover:bg-veil-surface-elevated hover:text-veil-text-primary',
        danger: 'bg-veil-danger text-veil-accent-ink hover:brightness-110',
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
        'bottom-right': 'fixed z-40 right-[var(--veil-fab-offset)] bottom-[var(--veil-fab-offset)]',
        'bottom-left': 'fixed z-40 left-[var(--veil-fab-offset)] bottom-[var(--veil-fab-offset)]',
        'bottom-center':
          'fixed z-40 left-1/2 -translate-x-1/2 bottom-[var(--veil-fab-offset)]',
        'top-right': 'fixed z-40 right-[var(--veil-fab-offset)] top-[var(--veil-fab-offset)]',
        'top-left': 'fixed z-40 left-[var(--veil-fab-offset)] top-[var(--veil-fab-offset)]',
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
  'bottom-right': 'right-[var(--veil-fab-offset)] bottom-[var(--veil-fab-offset)] items-end',
  'bottom-left': 'left-[var(--veil-fab-offset)] bottom-[var(--veil-fab-offset)] items-start',
  'bottom-center': 'left-1/2 -translate-x-1/2 bottom-[var(--veil-fab-offset)] items-center',
  'top-right': 'right-[var(--veil-fab-offset)] top-[var(--veil-fab-offset)] items-end',
  'top-left': 'left-[var(--veil-fab-offset)] top-[var(--veil-fab-offset)] items-start',
  static: 'relative items-end',
};

/** Actions stack away from the button, so a top-anchored dial opens downward. */
export const dialListBase = 'flex flex-col gap-3';
export const dialListDown = 'order-last mt-3 flex-col';
export const dialListUp = 'order-first mb-3 flex-col-reverse';

export const dialActionBase =
  'flex items-center gap-3 transition-all duration-veil-base';

export const dialActionHiddenBase = 'pointer-events-none translate-y-1 opacity-0';

export const dialActionButtonBase =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-veil-border bg-veil-surface-elevated text-veil-text-secondary shadow-veil-overlay transition-colors hover:bg-veil-surface hover:text-veil-text-primary focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-40 [&_svg]:h-4 [&_svg]:w-4';

export const dialActionLabelBase =
  'whitespace-nowrap rounded-veil border border-veil-border bg-veil-surface-elevated px-2.5 py-1 text-[13px] text-veil-text-primary shadow-veil-overlay';

export const dialBackdropBase = 'fixed inset-0 z-30 bg-veil-overlay/40 backdrop-blur-[1px]';

export const badgeBase =
  'absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-veil-danger px-1 text-[11px] font-semibold leading-none text-veil-accent-ink ring-2 ring-veil-ink';
