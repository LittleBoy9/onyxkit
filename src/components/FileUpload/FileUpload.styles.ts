import { cn } from '../../utils/cn';

export const dropzoneBase =
  'flex flex-col items-center justify-center rounded-veil-lg border-2 border-dashed border-veil-border bg-veil-surface/30 px-6 py-10 text-center transition-colors hover:border-veil-accent/30 hover:bg-veil-surface/50 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/40';

export const dropzoneActive = 'border-veil-accent/50 bg-veil-surface/50';

export const fileListBase = 'mt-4 space-y-2';

export const fileItemBase =
  'flex items-center justify-between rounded-veil border border-veil-border-subtle bg-veil-surface/50 px-3 py-2';

export const fileNameBase = 'text-sm text-veil-text-primary truncate';

export const fileSizeBase = 'text-xs text-veil-text-muted ml-2';

export const removeBase =
  'inline-flex h-6 w-6 items-center justify-center rounded-veil text-veil-text-muted hover:text-veil-danger hover:bg-veil-text-primary/[0.05] transition-colors';

export function fileUploadDropzoneStyles({ isDragActive, className }: { isDragActive?: boolean; className?: string }): string {
  return cn(dropzoneBase, isDragActive && dropzoneActive, className);
}

export function fileUploadListStyles(className?: string): string {
  return cn(fileListBase, className);
}

export function fileUploadItemStyles(className?: string): string {
  return cn(fileItemBase, className);
}

export function fileUploadRemoveStyles(className?: string): string {
  return cn(removeBase, className);
}
