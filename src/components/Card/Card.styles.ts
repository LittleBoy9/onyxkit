import { cva, type VariantProps } from '../../utils/cva';

export const cardVariants = cva('rounded-veil-lg border transition-all', {
  variants: {
    variant: {
      default: 'border-veil-border bg-veil-surface/80',
      elevated: 'border-veil-border bg-veil-surface-elevated shadow-veil-overlay',
      ghost: 'border-transparent bg-transparent',
      outline: 'border-veil-border-strong bg-transparent',
      /** Accent-tinted, for the one card on a page that should pull focus. */
      accent: 'border-veil-accent/40 bg-veil-accent/[0.07]',
    },
    /**
     * Clickable cards need to look and behave clickable — a lift, a stronger
     * border, and a focus ring for keyboard users.
     */
    interactive: {
      true: 'cursor-pointer hover:-translate-y-0.5 hover:border-veil-border-strong hover:shadow-veil-overlay focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink active:translate-y-0',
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
export const cardHeaderDivider = 'border-b border-veil-border-subtle';

export const cardTitleVariants = cva('font-semibold leading-tight tracking-tight text-veil-text-primary', {
  variants: {
    size: { sm: 'text-sm', md: 'text-[15px]', lg: 'text-lg' },
  },
  defaultVariants: { size: 'md' },
});

export const cardDescriptionVariants = cva('text-veil-text-muted', {
  variants: {
    size: { sm: 'text-xs', md: 'text-[13px]', lg: 'text-sm' },
  },
  defaultVariants: { size: 'md' },
});

export const cardContentBase = 'text-sm text-veil-text-secondary';

export const cardFooterBase = 'flex items-center gap-2';
export const cardFooterDivider = 'border-t border-veil-border-subtle';

/**
 * Media sits flush to the card edge, so it has to clip to the card's radius —
 * only the corners on its own side, since media in the middle has none.
 */
export const cardMediaBase = 'relative overflow-hidden bg-veil-surface-3 [&>img]:h-full [&>img]:w-full [&>img]:object-cover';

export const cardMediaPosition: Record<'top' | 'bottom' | 'none', string> = {
  top: '-mt-px rounded-t-veil-lg',
  bottom: '-mb-px rounded-b-veil-lg',
  none: '',
};
