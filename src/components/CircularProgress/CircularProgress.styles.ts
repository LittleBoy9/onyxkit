import { cn } from '../../utils/cn';

export const containerBase = 'relative inline-flex items-center justify-center';

export const labelBase = 'absolute text-xs font-medium text-veil-text-secondary';

export function circularProgressStyles(className?: string): string {
  return cn(containerBase, className);
}

export function circularProgressLabelStyles(className?: string): string {
  return cn(labelBase, className);
}
