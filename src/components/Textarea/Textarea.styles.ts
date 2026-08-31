import { cn } from '../../utils/cn';

export interface TextareaStyleProps {
  error?: boolean;
  className?: string;
}

const base =
  'flex w-full min-h-[80px] rounded-onyx border bg-onyx-surface/50 px-3 py-2 text-sm text-onyx-text-primary placeholder:text-onyx-text-placeholder focus:outline-none focus:ring-[1.5px] focus:ring-onyx-accent/60 focus:border-onyx-accent/30 disabled:cursor-not-allowed disabled:opacity-40 transition-all duration-150 resize-y';

const normalBorder = 'border-onyx-border-strong';
const errorBorder = 'border-onyx-danger/40 focus:ring-onyx-danger/50 focus:border-onyx-danger/30';

export function textareaStyles({ error, className }: TextareaStyleProps): string {
  return cn(base, error ? errorBorder : normalBorder, className);
}

export const labelBase = 'block text-xs font-medium text-onyx-text-muted mb-1.5 tracking-wide uppercase';
export const errorTextBase = 'mt-1.5 text-xs text-onyx-danger font-medium';
