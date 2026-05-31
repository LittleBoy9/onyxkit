import { cn } from '../../utils/cn';

export const buttonBase =
  'inline-flex items-center justify-center gap-1.5 rounded-veil text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-40 h-9 px-3 border border-veil-border bg-veil-surface text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary';

export function copyButtonStyles(className?: string): string {
  return cn(buttonBase, className);
}
