import { cn } from '../../utils/cn';

export const groupBase =
  'inline-flex items-center justify-center rounded-onyx bg-onyx-surface border border-onyx-border p-1 gap-0.5';

export const itemBase =
  'inline-flex items-center justify-center rounded-onyx text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-40 bg-transparent text-onyx-text-secondary hover:bg-onyx-text-primary/[0.05] hover:text-onyx-text-primary data-[state=on]:bg-onyx-accent data-[state=on]:text-onyx-accent-ink';

export const sizes: Record<string, string> = {
  sm: 'h-7 px-2.5 text-xs',
  md: 'h-8 px-3 text-sm',
  lg: 'h-9 px-4 text-sm',
};

export function toggleGroupStyles(className?: string): string {
  return cn(groupBase, className);
}

export function toggleGroupItemStyles({ size = 'md', className }: { size?: string; className?: string }): string {
  return cn(itemBase, sizes[size], className);
}
