import { cn } from '../../utils/cn';

export const buttonBase =
  'inline-flex items-center justify-center gap-1.5 rounded-onyx text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-40 h-9 px-3 border border-onyx-border bg-onyx-surface text-onyx-text-secondary hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary';

export function copyButtonStyles(className?: string): string {
  return cn(buttonBase, className);
}
