import { cn } from '../../utils/cn';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
export type TextSize = 'xs' | 'sm' | 'md' | 'lg';

const headingBase = 'font-semibold tracking-tight text-veil-text-primary';

const headingSizes: Record<HeadingLevel, string> = {
  h1: 'text-3xl sm:text-4xl',
  h2: 'text-2xl sm:text-3xl',
  h3: 'text-xl sm:text-2xl',
  h4: 'text-lg sm:text-xl',
};

export function headingStyles({ as = 'h2', className }: { as?: HeadingLevel; className?: string }): string {
  return cn(headingBase, headingSizes[as], className);
}

const textBase = 'text-veil-text-secondary';

const textSizes: Record<TextSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export function textStyles({ size = 'md', className }: { size?: TextSize; className?: string }): string {
  return cn(textBase, textSizes[size], className);
}

export const mutedBase = 'text-sm text-veil-text-muted';
export const leadBase = 'text-lg sm:text-xl text-veil-text-muted leading-relaxed';
export const smallBase = 'text-xs text-veil-text-muted leading-normal';

export function mutedStyles(className?: string): string {
  return cn(mutedBase, className);
}

export function leadStyles(className?: string): string {
  return cn(leadBase, className);
}

export function smallStyles(className?: string): string {
  return cn(smallBase, className);
}
