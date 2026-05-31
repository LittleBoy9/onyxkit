import { cn } from '../../utils/cn';

export function aspectRatioWrapperStyles(className?: string): string {
  return cn('relative w-full', className);
}

export const contentBase = 'absolute inset-0';
