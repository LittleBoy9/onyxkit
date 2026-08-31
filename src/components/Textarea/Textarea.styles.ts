import { cn } from '../../utils/cn';

export interface TextareaStyleProps {
  error?: boolean;
  className?: string;
}

const base =
  'flex w-full min-h-[80px] rounded-veil border bg-veil-surface/50 px-3 py-2 text-sm text-veil-text-primary placeholder:text-veil-text-placeholder focus:outline-none focus:ring-[1.5px] focus:ring-veil-accent/60 focus:border-veil-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150 resize-y';

const normalBorder = 'border-veil-border-strong';
const errorBorder = 'border-veil-danger/40 focus:ring-veil-danger/50 focus:border-veil-danger/30';

export function textareaStyles({ error, className }: TextareaStyleProps): string {
  return cn(base, error ? errorBorder : normalBorder, className);
}

export const labelBase = 'block text-xs font-medium text-veil-text-muted mb-1.5 tracking-wide uppercase';
export const errorTextBase = 'mt-1.5 text-xs text-veil-danger font-medium';
