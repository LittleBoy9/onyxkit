import { cn } from '../../utils/cn';

export const wrapperBase = 'w-[220px] rounded-veil-lg border border-veil-border bg-veil-surface p-3 shadow-xl shadow-veil-overlay-strong';

export const inputRowBase = 'flex items-center gap-2 mb-3';

export const previewBase = 'h-8 w-8 rounded-veil border border-veil-border flex-shrink-0';

export const hexInputBase =
  'flex h-8 w-full rounded-veil border border-veil-border bg-veil-surface/50 px-2 text-xs text-veil-text-primary uppercase outline-none focus-visible:border-veil-accent/40 font-mono';

export const swatchGridBase = 'grid grid-cols-6 gap-1.5';

export const swatchBase = 'h-6 w-6 rounded-veil cursor-pointer border border-veil-border-subtle transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-veil-accent';

export const swatchActive = 'ring-1 ring-veil-accent ring-offset-1 ring-offset-veil-surface';

export function colorPickerStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function colorPickerPreviewStyles(className?: string): string {
  return cn(previewBase, className);
}

export function colorPickerHexInputStyles(className?: string): string {
  return cn(hexInputBase, className);
}

export function colorPickerSwatchStyles({ active, className }: { active?: boolean; className?: string }): string {
  return cn(swatchBase, active && swatchActive, className);
}
