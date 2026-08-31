import { cn } from '../../utils/cn';

export type OTPInputSize = 'sm' | 'md' | 'lg';

const base =
  'flex h-full w-full appearance-none rounded-onyx border bg-onyx-surface/50 text-center text-onyx-text-primary placeholder:text-onyx-text-placeholder focus:outline-none focus:ring-[1.5px] focus:ring-onyx-accent/60 focus:border-onyx-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150';

const sizes: Record<OTPInputSize, string> = {
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
};

const normalBorder = 'border-onyx-border-strong';
const errorBorder = 'border-onyx-danger/40 focus:ring-onyx-danger/50 focus:border-onyx-danger/30';

export interface OTPInputStyleProps {
  size?: OTPInputSize;
  error?: boolean;
  className?: string;
}

export function otpInputStyles({ size = 'md', error, className }: OTPInputStyleProps): string {
  return cn(base, sizes[size], error ? errorBorder : normalBorder, className);
}

export const wrapperBase = 'flex items-center gap-2';
export const separatorBase = 'text-onyx-text-placeholder';
