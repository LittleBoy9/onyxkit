import { cva, type VariantProps } from '../../utils/cva';

export type TimelineOrientation = 'vertical' | 'horizontal';
export type TimelineSize = 'sm' | 'md' | 'lg';
export type TimelineItemVariant = 'default' | 'active' | 'success' | 'warning' | 'error';

/* The connector is a flex child that grows to fill the space beside/below the
   dot. It is never absolutely positioned, so it can't collapse to zero. */

export interface TimelineLayout {
  orientation: TimelineOrientation;
  /** Horizontal timelines stack vertically below the `sm` breakpoint. */
  responsive: boolean;
}

/*
 * Layout classes are written out per combination rather than composed from CVA
 * compound variants: a compound can only *add* classes, so a horizontal-only
 * rule like `w-full` could not be scoped back to `sm:` for the responsive case
 * and leaked into the stacked layout, pushing content off screen.
 */

export function rootClasses({ orientation, responsive }: TimelineLayout): string {
  if (orientation === 'vertical') return 'relative flex w-full flex-col';
  return responsive
    ? 'relative flex w-full flex-col sm:flex-row'
    : 'relative flex w-full flex-row';
}

export function itemClasses({ orientation, responsive }: TimelineLayout): string {
  if (orientation === 'vertical') return 'relative flex flex-row gap-4';
  return responsive
    ? 'relative flex flex-row gap-4 sm:flex-1 sm:flex-col sm:gap-3'
    : 'relative flex flex-1 flex-col gap-3';
}

/** The rail: dot plus the connector that grows to fill the remaining space. */
export function indicatorClasses({ orientation, responsive }: TimelineLayout): string {
  if (orientation === 'vertical') return 'flex shrink-0 flex-col items-center';
  return responsive
    ? 'flex shrink-0 flex-col items-center sm:w-full sm:flex-row'
    : 'flex w-full shrink-0 flex-row items-center';
}

export function connectorClasses({ orientation, responsive }: TimelineLayout): string {
  const base = 'shrink-0 bg-veil-border-strong';
  if (orientation === 'vertical') return `${base} my-1 w-px flex-1`;
  return responsive
    ? `${base} my-1 w-px flex-1 sm:mx-2 sm:my-0 sm:h-px sm:w-auto`
    : `${base} mx-2 h-px flex-1`;
}

export function contentClasses(
  { orientation, responsive }: TimelineLayout,
  isLast: boolean
): string {
  const pad = isLast ? '' : ' pb-6';
  if (orientation === 'vertical') return `min-w-0 flex-1${pad}`;
  return responsive
    ? `min-w-0 flex-1${pad} sm:flex-none sm:pb-0 sm:pr-4`
    : 'min-w-0 pr-4';
}

export const dotVariants = cva(
  'relative z-10 flex shrink-0 items-center justify-center rounded-full border-2 transition-colors',
  {
    variants: {
      size: {
        sm: 'h-5 w-5 [&_svg]:h-2.5 [&_svg]:w-2.5',
        md: 'h-7 w-7 [&_svg]:h-3.5 [&_svg]:w-3.5',
        lg: 'h-9 w-9 [&_svg]:h-4 [&_svg]:w-4',
      },
      variant: {
        default: 'border-veil-border-strong bg-veil-surface-elevated text-veil-text-muted',
        active: 'border-veil-accent bg-veil-accent text-veil-accent-ink',
        success: 'border-veil-success bg-veil-success/15 text-veil-success',
        warning: 'border-veil-warning bg-veil-warning/15 text-veil-warning',
        error: 'border-veil-danger bg-veil-danger/15 text-veil-danger',
      },
      /** Solid dot when there is no icon. */
      filled: { true: '', false: '' },
    },
    compoundVariants: [
      { filled: true, variant: 'success', class: 'bg-veil-success' },
      { filled: true, variant: 'warning', class: 'bg-veil-warning' },
      { filled: true, variant: 'error', class: 'bg-veil-danger' },
    ],
    defaultVariants: { size: 'md', variant: 'default', filled: false },
  }
);

export const connectorVariants = cva('shrink-0 bg-veil-border-strong', {
  variants: {
    orientation: {
      vertical: 'w-px flex-1 my-1',
      horizontal: 'h-px flex-1 mx-2',
    },
    responsive: { true: '', false: '' },
  },
  compoundVariants: [
    { orientation: 'horizontal', responsive: true, class: 'w-px flex-1 my-1 sm:mx-2 sm:my-0 sm:h-px sm:w-auto' },
  ],
  defaultVariants: { orientation: 'vertical', responsive: true },
});

export const contentVariants = cva('min-w-0', {
  variants: {
    orientation: {
      vertical: 'flex-1 pb-6',
      horizontal: 'pr-4',
    },
    responsive: { true: '', false: '' },
  },
  compoundVariants: [
    { orientation: 'horizontal', responsive: true, class: 'flex-1 pb-6 sm:flex-none sm:pb-0 sm:pr-4' },
  ],
  defaultVariants: { orientation: 'vertical', responsive: true },
});

export const titleVariants = cva('font-medium text-veil-text-primary', {
  variants: { size: { sm: 'text-xs', md: 'text-sm', lg: 'text-[15px]' } },
  defaultVariants: { size: 'md' },
});

export const descriptionVariants = cva('mt-0.5 text-veil-text-muted', {
  variants: { size: { sm: 'text-[11px]', md: 'text-sm', lg: 'text-sm' } },
  defaultVariants: { size: 'md' },
});

export const timeVariants = cva('mt-1 text-veil-text-muted', {
  variants: { size: { sm: 'text-[10px]', md: 'text-xs', lg: 'text-xs' } },
  defaultVariants: { size: 'md' },
});

export type TimelineSizeVariant = NonNullable<VariantProps<typeof dotVariants>['size']>;
