import { cn } from '../../utils/cn';

/**
 * ScrollArea styles the *native* scrollbar through token-driven CSS in
 * styles/index.css rather than rendering its own scrollbar elements, so the
 * scrollbar/thumb style exports that used to live here had no consumer.
 */
export const rootBase = 'relative overflow-hidden rounded-veil-lg border border-veil-border';

export const viewportBase = 'h-full w-full rounded-[inherit]';

export function scrollAreaRootStyles(className?: string): string {
  return cn(rootBase, className);
}

export function scrollAreaViewportStyles(className?: string): string {
  return cn(viewportBase, className);
}
