import { cn } from '../../utils/cn';

export type ToggleVariant = 'default' | 'outline' | 'ghost';
export type ToggleSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center rounded-veil text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-40';

const variants: Record<ToggleVariant, string> = {
  default:
    'bg-transparent text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary data-[state=on]:bg-veil-accent data-[state=on]:text-veil-accent-ink',
  outline:
    'border border-veil-border-strong bg-transparent text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary data-[state=on]:bg-veil-text-primary/[0.05] data-[state=on]:border-veil-accent/50 data-[state=on]:text-veil-accent',
  ghost:
    'bg-transparent text-veil-text-secondary hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary data-[state=on]:bg-veil-text-primary/[0.05] data-[state=on]:text-veil-accent',
};

const sizes: Record<ToggleSize, string> = {
  sm: 'h-8 px-2.5 text-xs',
  md: 'h-9 px-3 text-sm',
  lg: 'h-10 px-4 text-sm',
};

export interface ToggleStyleProps {
  variant?: ToggleVariant;
  size?: ToggleSize;
  className?: string;
}

export function toggleStyles({ variant = 'default', size = 'md', className }: ToggleStyleProps): string {
  return cn(base, variants[variant], sizes[size], className);
}
