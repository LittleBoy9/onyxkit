import { cn } from '../../utils/cn';

export const panelBase = 'flex h-full w-full overflow-hidden';

export const handleBase =
  'relative flex shrink-0 items-center justify-center bg-transparent transition-colors hover:bg-veil-accent/20 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70';

export const handleHorizontal = 'w-1 cursor-col-resize';

export const handleVertical = 'h-1 cursor-row-resize';

export const handleDotBase = 'rounded-full bg-veil-surface-elevated';

export const handleDotHorizontal = 'h-4 w-[2px]';

export const handleDotVertical = 'h-[2px] w-4';

export function resizablePanelStyles(className?: string): string {
  return cn(panelBase, className);
}

export function resizableHandleStyles({ orientation, className }: { orientation: 'horizontal' | 'vertical'; className?: string }): string {
  return cn(handleBase, orientation === 'horizontal' ? handleHorizontal : handleVertical, className);
}

export function resizableHandleDotStyles({ orientation, className }: { orientation: 'horizontal' | 'vertical'; className?: string }): string {
  return cn(handleDotBase, orientation === 'horizontal' ? handleDotHorizontal : handleDotVertical, className);
}
