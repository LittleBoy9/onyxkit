import { cn } from '../../utils/cn';

export const navBase =
  'fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around border-t border-veil-border-subtle bg-veil-ink/90 backdrop-blur-xl';

export const itemBase =
  'flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium text-veil-text-muted transition-colors hover:text-veil-text-secondary';

export const itemActive = 'text-veil-accent';

export const iconBase = 'h-5 w-5';

export function bottomNavStyles(className?: string): string {
  return cn(navBase, className);
}

export function bottomNavItemStyles({ active, className }: { active?: boolean; className?: string }): string {
  return cn(itemBase, active && itemActive, className);
}
