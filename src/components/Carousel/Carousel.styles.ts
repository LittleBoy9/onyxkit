import { cn } from '../../utils/cn';

export const viewportBase = 'relative overflow-hidden rounded-veil-lg';

export const containerBase = 'flex';

export const itemBase = 'min-w-0 shrink-0 grow-0 basis-full';

export const controlsBase = 'flex items-center justify-center gap-2 mt-4';

export const buttonBase =
  'inline-flex h-8 w-8 items-center justify-center rounded-full border border-veil-border-strong bg-veil-surface text-veil-text-secondary transition-colors hover:bg-veil-text-primary/[0.05] hover:text-veil-text-primary disabled:opacity-40';

export const dotsBase = 'flex items-center gap-1.5';

export const dotBase = 'h-1.5 w-1.5 rounded-full transition-all duration-200';

// Inactive dots were #FFFFFF in light mode — only the active dot showed.
export const dotInactive = 'bg-veil-text-muted/35 hover:bg-veil-text-muted/60';

export const dotActive = 'bg-veil-accent w-4';

export function carouselViewportStyles(className?: string): string {
  return cn(viewportBase, className);
}

export function carouselContainerStyles(className?: string): string {
  return cn(containerBase, className);
}

export function carouselItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function carouselControlsStyles(className?: string): string {
  return cn(controlsBase, className);
}

export function carouselButtonStyles(className?: string): string {
  return cn(buttonBase, className);
}

export function carouselDotStyles({ active, className }: { active?: boolean; className?: string }): string {
  return cn(dotBase, active ? dotActive : dotInactive, className);
}
