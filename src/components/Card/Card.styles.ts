import { cva, type VariantProps } from '../../utils/cva';

export const cardVariants = cva('rounded-onyx-lg border transition-all', {
  variants: {
    variant: {
      default: 'border-onyx-border bg-onyx-surface/80',
      elevated: 'border-onyx-border bg-onyx-surface-elevated shadow-onyx-overlay',
      ghost: 'border-transparent bg-transparent',
      outline: 'border-onyx-border-strong bg-transparent',
      /** Accent-tinted, for the one card on a page that should pull focus. */
      accent: 'border-onyx-accent/40 bg-onyx-accent/[0.07]',
    },
    /**
     * Clickable cards need to look and behave clickable — a lift, a stronger
     * border, and a focus ring for keyboard users.
     */
    interactive: {
      true: 'cursor-pointer hover:-translate-y-0.5 hover:border-onyx-border-strong hover:shadow-onyx-overlay focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink active:translate-y-0',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', interactive: false },
});

export type CardVariant = NonNullable<VariantProps<typeof cardVariants>['variant']>;
export type CardSize = 'sm' | 'md' | 'lg';

/** Padding scale shared by header, content and footer so they stay aligned. */
export const cardPadding: Record<CardSize, string> = {
  sm: 'p-3.5',
  md: 'p-5',
  lg: 'p-7',
};

export const cardHeaderBase = 'flex items-start gap-3';
export const cardHeaderDivider = 'border-b border-onyx-border-subtle';

export const cardTitleVariants = cva('font-semibold leading-tight tracking-tight text-onyx-text-primary', {
  variants: {
    size: { sm: 'text-sm', md: 'text-[15px]', lg: 'text-lg' },
  },
  defaultVariants: { size: 'md' },
});

export const cardDescriptionVariants = cva('text-onyx-text-muted', {
  variants: {
    size: { sm: 'text-xs', md: 'text-[13px]', lg: 'text-sm' },
  },
  defaultVariants: { size: 'md' },
});

export const cardContentBase = 'text-sm text-onyx-text-secondary';

export const cardFooterBase = 'flex items-center gap-2';
export const cardFooterDivider = 'border-t border-onyx-border-subtle';

/**
 * Media sits flush to the card edge, so it has to clip to the card's radius —
 * only the corners on its own side, since media in the middle has none.
 */
export const cardMediaBase = 'relative overflow-hidden bg-onyx-surface-3 [&>img]:h-full [&>img]:w-full [&>img]:object-cover';

export const cardMediaPosition: Record<'top' | 'bottom' | 'none', string> = {
  top: '-mt-px rounded-t-onyx-lg',
  bottom: '-mb-px rounded-b-onyx-lg',
  none: '',
};
