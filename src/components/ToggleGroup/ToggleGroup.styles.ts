import { cn } from '../../utils/cn';

export const groupBase =
  'inline-flex items-center justify-center rounded-veil bg-veil-surface border border-veil-border p-1 gap-0.5';

export const itemBase =
  'inline-flex items-center justify-center rounded-veil text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-40 bg-transparent text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary data-[state=on]:bg-veil-accent data-[state=on]:text-veil-accent-ink';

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
