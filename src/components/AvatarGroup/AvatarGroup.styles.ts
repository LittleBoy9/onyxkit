import { cn } from '../../utils/cn';

export const groupBase = 'flex items-center -space-x-2';

export const overflowBase =
  'relative inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-veil-ink bg-veil-surface-elevated text-[10px] font-medium text-veil-text-secondary';

export function avatarGroupStyles(className?: string): string {
  return cn(groupBase, className);
}

export function avatarGroupOverflowStyles(className?: string): string {
  return cn(overflowBase, className);
}
