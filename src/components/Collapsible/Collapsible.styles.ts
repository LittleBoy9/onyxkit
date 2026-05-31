import { cn } from '../../utils/cn';

export const triggerBase =
  'flex w-full items-center justify-between rounded-veil py-3 text-sm font-medium text-veil-text-primary transition-all hover:text-veil-accent focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink';

export const contentBase = 'overflow-hidden transition-all data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down';

export const innerBase = 'pb-3 text-sm text-veil-text-muted';

export function collapsibleTriggerStyles(className?: string): string {
  return cn(triggerBase, className);
}

export function collapsibleContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function collapsibleInnerStyles(className?: string): string {
  return cn(innerBase, className);
}
