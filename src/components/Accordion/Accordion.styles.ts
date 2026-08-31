import { cva, type VariantProps } from '../../utils/cva';
import { cn } from '../../utils/cn';

export const accordionRootVariants = cva('w-full', {
  variants: {
    variant: {
      /** Hairline-divided list inside one border. */
      default: 'rounded-onyx-lg border border-onyx-border divide-y divide-onyx-border-subtle',
      /** Dividers only, no outer chrome. */
      ghost: 'divide-y divide-onyx-border-subtle',
      /** Each item its own card, for a looser, more scannable list. */
      separated: 'flex flex-col gap-2',
    },
  },
  defaultVariants: { variant: 'default' },
});

export type AccordionVariant = NonNullable<VariantProps<typeof accordionRootVariants>['variant']>;

export const accordionItemVariants = cva('', {
  variants: {
    variant: {
      default: '',
      ghost: '',
      separated:
        'rounded-onyx-lg border border-onyx-border bg-onyx-surface/30 transition-colors data-[state=open]:bg-onyx-surface/60',
    },
  },
  defaultVariants: { variant: 'default' },
});

export const triggerVariants = cva(
  'group/trigger flex w-full items-center gap-3 py-4 px-5 text-left text-sm font-medium text-onyx-text-primary transition-colors hover:text-onyx-accent focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-onyx-text-primary',
  {
    variants: {
      iconPosition: {
        end: 'justify-between',
        // The marker leads, so every label starts at the same x.
        start: 'flex-row-reverse justify-end',
      },
    },
    defaultVariants: { iconPosition: 'end' },
  }
);

/**
 * Height animates through grid-template-rows 0fr → 1fr, which is the only way
 * to transition to an auto height without measuring in JS. The content stays
 * mounted so the transition has something to run on — it used to unmount, so
 * `transition-all` had no effect and the panel simply popped.
 */
export const contentBase =
  'grid transition-[grid-template-rows] duration-onyx-base ease-out motion-reduce:transition-none';

export const contentOpen = 'grid-rows-[1fr]';
export const contentClosed = 'grid-rows-[0fr]';

/** The row that actually clips. Height animation needs min-h-0 on the child. */
export const contentClipBase = 'min-h-0 overflow-hidden';

export const innerBase = 'px-5 pb-4 text-sm leading-relaxed text-onyx-text-muted';

export const iconBase = 'transition-colors group-hover/trigger:text-onyx-accent';

export function accordionTriggerStyles(
  opts: { iconPosition?: 'start' | 'end'; className?: string } = {}
): string {
  return triggerVariants({ iconPosition: opts.iconPosition, className: opts.className });
}

export function accordionContentStyles(open: boolean, className?: string): string {
  return cn(contentBase, open ? contentOpen : contentClosed, className);
}

export function accordionInnerStyles(className?: string): string {
  return cn(innerBase, className);
}
