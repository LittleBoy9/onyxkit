import { cva, type VariantProps } from '../../utils/cva';

export const emptyStateVariants = cva(
  'relative isolate flex flex-col items-center justify-center overflow-hidden text-center',
  {
    variants: {
      variant: {
        /** Dashed outline — the default, reads as "a slot waiting to be filled". */
        dashed: 'rounded-veil-lg border border-dashed border-veil-border bg-veil-surface/30',
        /** Solid card, for an empty state that is a destination rather than a gap. */
        solid: 'rounded-veil-lg border border-veil-border bg-veil-surface/60',
        /** No chrome at all — for dropping inside a card, table or panel. */
        plain: '',
      },
      size: {
        sm: 'gap-1 p-6',
        md: 'gap-1.5 p-10',
        lg: 'gap-2 p-16',
      },
    },
    defaultVariants: { variant: 'dashed', size: 'md' },
  }
);

export type EmptyStateVariant = NonNullable<VariantProps<typeof emptyStateVariants>['variant']>;
export type EmptyStateSize = NonNullable<VariantProps<typeof emptyStateVariants>['size']>;

/**
 * The icon sits in a tinted disc rather than floating bare, so a lone glyph
 * reads as a deliberate mark instead of a stray character.
 */
export const iconVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center rounded-full bg-veil-text-primary/[0.04] text-veil-text-muted ring-1 ring-inset ring-veil-border',
  {
    variants: {
      size: {
        sm: 'mb-2 h-10 w-10 [&_svg]:h-5 [&_svg]:w-5',
        md: 'mb-3 h-14 w-14 [&_svg]:h-6 [&_svg]:w-6',
        lg: 'mb-4 h-20 w-20 [&_svg]:h-8 [&_svg]:w-8',
      },
    },
    defaultVariants: { size: 'md' },
  }
);

export const titleVariants = cva('font-semibold tracking-tight text-veil-text-primary', {
  variants: {
    size: { sm: 'text-sm', md: 'text-base', lg: 'text-lg' },
  },
  defaultVariants: { size: 'md' },
});

export const descriptionVariants = cva('text-veil-text-muted', {
  variants: {
    size: {
      sm: 'max-w-xs text-[13px] leading-relaxed',
      md: 'max-w-sm text-sm leading-relaxed',
      lg: 'max-w-md text-[15px] leading-relaxed',
    },
  },
  defaultVariants: { size: 'md' },
});

export const actionVariants = cva('flex flex-wrap items-center justify-center gap-2', {
  variants: {
    size: { sm: 'mt-3', md: 'mt-5', lg: 'mt-6' },
  },
  defaultVariants: { size: 'md' },
});

/**
 * Decoration sits behind the content. Positioned children paint above static
 * ones, so without an explicit negative layer the bloom would cover the text —
 * the base carries `isolate` so this stays inside the component.
 */
export const decorationBase = 'pointer-events-none absolute inset-0 -z-10 overflow-hidden';

/** Soft accent bloom behind the icon, so the panel is not a flat grey box. */
export const glowBase =
  'absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-veil-accent/10 blur-3xl';

/** Faint grid, masked to fade out — gives the empty area some texture. */
export const patternBase = 'veil-empty-pattern absolute inset-0';
