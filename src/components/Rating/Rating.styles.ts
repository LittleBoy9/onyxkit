import { cn } from '../../utils/cn';

export const containerBase = 'inline-flex items-center gap-0.5';

export const starBase = 'cursor-pointer transition-colors';

export const starReadonly = 'cursor-default';

export const sizeMap: Record<string, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export const colorEmpty = 'text-veil-text-placeholder';
export const colorFilled = 'text-veil-accent';
export const colorHalf = 'text-veil-accent';

export function ratingStyles({ readonly, className }: { readonly?: boolean; className?: string }): string {
  return cn(containerBase, readonly && starReadonly, className);
}

export function ratingStarStyles({
  filled,
  size = 'md',
  className,
}: {
  filled?: boolean;
  size?: string;
  className?: string;
}): string {
  return cn(starBase, sizeMap[size] || sizeMap.md, filled ? colorFilled : colorEmpty, className);
}
