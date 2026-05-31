import { cn } from '../../utils/cn';

export const containerBase =
  'flex flex-col items-center justify-center text-center rounded-veil-lg border border-dashed border-veil-border bg-veil-surface/30 p-8';

export const iconBase = 'mb-4 text-veil-text-muted';

export const titleBase = 'text-sm font-semibold text-veil-text-primary';

export const descriptionBase = 'mt-1 text-sm text-veil-text-muted max-w-xs';

export const actionBase = 'mt-4';

export function emptyStateStyles(className?: string): string {
  return cn(containerBase, className);
}
