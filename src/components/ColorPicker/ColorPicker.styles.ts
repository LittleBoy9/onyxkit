import { cn } from '../../utils/cn';

export const wrapperBase = 'w-[220px] rounded-onyx-lg border border-onyx-border bg-onyx-surface p-3 shadow-xl shadow-onyx-overlay-strong';

export const inputRowBase = 'flex items-center gap-2 mb-3';

export const previewBase = 'h-8 w-8 rounded-onyx border border-onyx-border flex-shrink-0';

export const hexInputBase =
  'flex h-8 w-full rounded-onyx border border-onyx-border bg-onyx-surface/50 px-2 text-xs text-onyx-text-primary uppercase outline-none focus-visible:border-onyx-accent/40 font-mono';

export const swatchGridBase = 'grid grid-cols-6 gap-1.5';

export const swatchBase = 'h-6 w-6 rounded-onyx cursor-pointer border border-onyx-border-subtle transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-onyx-accent';

export const swatchActive = 'ring-1 ring-onyx-accent ring-offset-1 ring-offset-onyx-surface';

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
