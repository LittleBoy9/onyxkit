import { cn } from '../../utils/cn';

export const timelineBase = 'relative flex flex-col gap-0';

export const itemBase = 'relative flex gap-4 pb-8 last:pb-0';

export const connectorBase = 'absolute left-[11px] top-6 bottom-0 w-px bg-veil-text-primary/[0.06] last:hidden';

export const dotBase =
  'relative z-10 mt-1.5 h-6 w-6 flex-shrink-0 rounded-full border-2 border-veil-surface-elevated bg-veil-surface-elevated';

export const dotVariants: Record<string, string> = {
  default: 'bg-veil-surface-elevated border-veil-surface-elevated',
  active: 'bg-veil-accent border-veil-accent',
  success: 'bg-veil-success border-veil-success',
  error: 'bg-veil-danger border-veil-danger',
};

export const contentBase = 'flex-1 min-w-0';

export const titleBase = 'text-sm font-medium text-veil-text-primary';

export const descriptionBase = 'text-sm text-veil-text-muted mt-0.5';

export const timeBase = 'text-xs text-veil-text-muted mt-1';

export function timelineStyles(className?: string): string {
  return cn(timelineBase, className);
}

export function timelineItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function timelineConnectorStyles(className?: string): string {
  return cn(connectorBase, className);
}

export function timelineDotStyles(variant: string, className?: string): string {
  return cn(dotBase, dotVariants[variant] || dotVariants.default, className);
}

export function timelineContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function timelineTitleStyles(className?: string): string {
  return cn(titleBase, className);
}

export function timelineDescriptionStyles(className?: string): string {
  return cn(descriptionBase, className);
}

export function timelineTimeStyles(className?: string): string {
  return cn(timeBase, className);
}
