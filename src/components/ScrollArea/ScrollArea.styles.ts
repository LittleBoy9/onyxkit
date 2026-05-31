import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const viewportBase = 'h-full w-full rounded-[inherit]';

export const rootBase = 'relative overflow-hidden rounded-veil-lg border border-veil-border';

export const scrollbarBase =
  'flex touch-none select-none transition-colors duration-150';

export const scrollbarVertical = 'h-full w-2 border-l border-l-transparent p-[1px]';

export const scrollbarHorizontal = 'h-2 flex-col border-t border-t-transparent p-[1px]';

export const thumbBase =
  'relative flex-1 rounded-full bg-veil-surface-elevated/50 hover:bg-veil-surface-elevated/50';

export function scrollAreaRootStyles(className?: string): string {
  return cn(rootBase, className);
}

export function scrollAreaViewportStyles(className?: string): string {
  return cn(viewportBase, className);
}

export const scrollAreaScrollbarVariants = cva(
  [scrollbarBase],
  {
    variants: {
      orientation: {
        vertical: scrollbarVertical,
        horizontal: scrollbarHorizontal,
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  }
);

export type ScrollAreaOrientation = VariantProps<typeof scrollAreaScrollbarVariants>['orientation'];

export function scrollAreaThumbStyles(className?: string): string {
  return cn(thumbBase, className);
}
