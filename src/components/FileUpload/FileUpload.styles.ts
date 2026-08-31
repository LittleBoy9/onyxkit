import { cva, type VariantProps } from '../../utils/cva';

export const dropzoneVariants = cva(
  'relative flex w-full flex-col items-center justify-center rounded-veil-lg border-2 border-dashed text-center transition-colors focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/40',
  {
    variants: {
      size: {
        sm: 'gap-1 px-4 py-6',
        md: 'gap-1.5 px-6 py-10',
        lg: 'gap-2 px-8 py-14',
      },
      state: {
        idle: 'border-veil-border bg-veil-surface/30 hover:border-veil-accent/30 hover:bg-veil-surface/50',
        active: 'border-veil-accent bg-veil-accent/[0.06]',
        disabled: 'pointer-events-none border-veil-border bg-veil-surface/20 opacity-50',
        error: 'border-veil-danger/50 bg-veil-danger/[0.04]',
      },
      clickable: { true: 'cursor-pointer', false: '' },
    },
    defaultVariants: { size: 'md', state: 'idle', clickable: true },
  }
);

export type FileUploadSize = NonNullable<VariantProps<typeof dropzoneVariants>['size']>;

export const iconVariants = cva('text-veil-text-muted transition-colors', {
  variants: { size: { sm: 'h-5 w-5', md: 'h-7 w-7', lg: 'h-9 w-9' } },
  defaultVariants: { size: 'md' },
});

export const titleVariants = cva('font-medium text-veil-text-secondary', {
  variants: { size: { sm: 'text-xs', md: 'text-sm', lg: 'text-[15px]' } },
  defaultVariants: { size: 'md' },
});

export const hintVariants = cva('text-veil-text-muted', {
  variants: { size: { sm: 'text-[10px]', md: 'text-xs', lg: 'text-xs' } },
  defaultVariants: { size: 'md' },
});

export const listBase = 'mt-4 space-y-2';
export const gridBase = 'mt-4 grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2';

export const itemBase =
  'group/file flex items-center gap-3 rounded-veil border border-veil-border-subtle bg-veil-surface/50 px-3 py-2';

export const gridItemBase =
  'group/file relative overflow-hidden rounded-veil border border-veil-border-subtle bg-veil-surface/50';

export const thumbBase = 'h-10 w-10 shrink-0 rounded-veil-sm object-cover';
export const gridThumbBase = 'aspect-square w-full object-cover';

export const fileNameBase = 'truncate text-sm text-veil-text-primary';
export const fileSizeBase = 'shrink-0 text-xs text-veil-text-muted';

export const removeBase =
  'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-veil text-veil-text-muted transition-colors hover:bg-veil-text-primary/[0.06] hover:text-veil-danger';

export const errorBase = 'mt-2 text-xs text-veil-danger';
