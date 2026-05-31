import { cn } from '../../utils/cn';

export type SpinnerSize = 'sm' | 'md' | 'lg';

const base = 'inline-block animate-spin rounded-full border-current border-t-transparent';

const sizes: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-[2.5px]',
  lg: 'h-8 w-8 border-[3px]',
};

export interface SpinnerStyleProps {
  size?: SpinnerSize;
  className?: string;
}

export function spinnerStyles({ size = 'md', className }: SpinnerStyleProps): string {
  return cn(base, sizes[size], className);
}
