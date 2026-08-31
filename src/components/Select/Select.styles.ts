import { cn } from '../../utils/cn';

export type SelectSize = 'sm' | 'md' | 'lg';

const base =
  'flex w-full appearance-none rounded-veil border bg-veil-surface/50 px-3 py-2 text-sm text-veil-text-primary focus:outline-none focus:ring-[1.5px] focus:ring-veil-accent/60 focus:border-veil-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150';

const sizes: Record<SelectSize, string> = {
  sm: 'h-8 text-xs',
  md: 'h-10 text-sm',
  lg: 'h-11 text-base',
};

const normalBorder = 'border-veil-border-strong';
const errorBorder = 'border-veil-danger/40 focus:ring-veil-danger/50 focus:border-veil-danger/30';

export interface SelectStyleProps {
  size?: SelectSize;
  error?: boolean;
  className?: string;
}

export function selectStyles({ size = 'md', error, className }: SelectStyleProps): string {
  return cn(base, sizes[size], error ? errorBorder : normalBorder, className);
}

export const labelBase = 'block text-xs font-medium text-veil-text-muted mb-1.5 tracking-wide uppercase';
export const errorTextBase = 'mt-1.5 text-xs text-veil-danger font-medium';
export const wrapperBase = 'relative w-full';
export const iconBase = 'pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-veil-text-muted';
