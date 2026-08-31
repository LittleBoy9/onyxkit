import { cva, type VariantProps } from '../../utils/cva';
import { cn } from '../../utils/cn';

export const collapsibleRootVariants = cva('w-full', {
  variants: {
    variant: {
      /** No chrome — the original behaviour. */
      plain: '',
      /** A bordered card that tints when open. */
      card: 'rounded-veil-lg border border-veil-border bg-veil-surface/30 transition-colors data-[state=open]:bg-veil-surface/60',
    },
  },
  defaultVariants: { variant: 'plain' },
});

export type CollapsibleVariant = NonNullable<
  VariantProps<typeof collapsibleRootVariants>['variant']
>;

export const triggerVariants = cva(
  'group/trigger flex w-full items-center gap-3 rounded-veil text-left text-sm font-medium text-veil-text-primary transition-colors hover:text-veil-accent focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-veil-text-primary',
  {
    variants: {
      variant: { plain: 'py-3', card: 'px-4 py-3' },
      iconPosition: { end: 'justify-between', start: 'flex-row-reverse justify-end' },
    },
    defaultVariants: { variant: 'plain', iconPosition: 'end' },
  }
);

/**
 * Height animates through grid-template-rows 0fr → 1fr — the only way to
 * transition to an auto height without measuring in JS. The content stays
 * mounted so there is something to transition; it used to unmount, and the
 * `animate-collapsible-up`/`-down` classes it carried are not defined anywhere
 * in the project, so they emitted no CSS either way.
 */
export const contentBase =
  'grid transition-[grid-template-rows] duration-veil-base ease-out motion-reduce:transition-none';

export const contentOpen = 'grid-rows-[1fr]';
export const contentClosed = 'grid-rows-[0fr]';

/** Height animation needs min-h-0 on the clipped child. */
export const contentClipBase = 'min-h-0 overflow-hidden';

export const innerVariants = cva('text-sm text-veil-text-muted', {
  variants: {
    variant: { plain: 'pb-3', card: 'px-4 pb-3' },
  },
  defaultVariants: { variant: 'plain' },
});

export const iconBase = 'transition-colors group-hover/trigger:text-veil-accent';

export function collapsibleTriggerStyles(
  opts: { variant?: CollapsibleVariant; iconPosition?: 'start' | 'end'; className?: string } = {}
): string {
  return triggerVariants({
    variant: opts.variant,
    iconPosition: opts.iconPosition,
    className: opts.className,
  });
}

export function collapsibleContentStyles(open: boolean, className?: string): string {
  return cn(contentBase, open ? contentOpen : contentClosed, className);
}

export function collapsibleInnerStyles(variant?: CollapsibleVariant, className?: string): string {
  return innerVariants({ variant, className });
}
