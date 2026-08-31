import { cn } from '../../utils/cn';

export type OTPInputSize = 'sm' | 'md' | 'lg';

const base =
  'flex h-full w-full appearance-none rounded-veil border bg-veil-surface/50 text-center text-veil-text-primary placeholder:text-veil-text-placeholder focus:outline-none focus:ring-[1.5px] focus:ring-veil-accent/60 focus:border-veil-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150';

const sizes: Record<OTPInputSize, string> = {
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
};

const normalBorder = 'border-veil-border-strong';
const errorBorder = 'border-veil-danger/40 focus:ring-veil-danger/50 focus:border-veil-danger/30';

export interface OTPInputStyleProps {
  size?: OTPInputSize;
  error?: boolean;
  className?: string;
}

export function otpInputStyles({ size = 'md', error, className }: OTPInputStyleProps): string {
  return cn(base, sizes[size], error ? errorBorder : normalBorder, className);
}

export const wrapperBase = 'flex items-center gap-2';
export const separatorBase = 'text-veil-text-placeholder';
