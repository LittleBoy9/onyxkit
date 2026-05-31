import { cva } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const accordionRootVariants = cva(
  'w-full rounded-veil-lg border divide-y',
  {
    variants: {
      variant: {
        default: 'border-veil-border divide-veil-border-subtle',
        ghost: 'border-transparent divide-veil-border-subtle',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type AccordionVariant = 'default' | 'ghost';

export const itemBase = '';

export const triggerBase =
  'flex w-full items-center justify-between py-4 px-5 text-sm font-medium text-veil-text-primary transition-all hover:text-veil-accent focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink';

export const contentBase = 'overflow-hidden transition-all';

export const innerBase = 'pb-4 px-5 text-sm text-veil-text-muted leading-relaxed';

export function accordionItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function accordionTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}

export function accordionContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function accordionInnerStyles(className?: string): string {
  return cn(innerBase, className);
}
