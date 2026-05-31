import { cn } from '../../utils/cn';

export const listBase =
  'w-full rounded-veil-lg border border-veil-border bg-veil-surface/30 divide-y divide-veil-border-subtle';

export const itemBase = 'flex flex-col sm:flex-row sm:items-center px-4 py-3 gap-1 sm:gap-4';

export const termBase = 'text-xs font-medium text-veil-text-muted uppercase tracking-wider sm:w-1/3 sm:flex-shrink-0';

export const detailBase = 'text-sm text-veil-text-primary';

export function descriptionListStyles(className?: string): string {
  return cn(listBase, className);
}

export function descriptionListItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function descriptionListTermStyles(className?: string): string {
  return cn(termBase, className);
}

export function descriptionListDetailStyles(className?: string): string {
  return cn(detailBase, className);
}
