import { cva, type VariantProps } from '../../utils/cva';

export const tableRootVariants = cva('w-full caption-bottom border-collapse', {
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-[15px]',
    },
  },
  defaultVariants: { size: 'md' },
});

export type TableSize = NonNullable<VariantProps<typeof tableRootVariants>['size']>;

export const wrapperVariants = cva('w-full', {
  variants: {
    bordered: {
      true: 'overflow-auto rounded-onyx-lg border border-onyx-border',
      false: 'overflow-auto',
    },
  },
  defaultVariants: { bordered: true },
});

export const headerBase = 'border-b border-onyx-border bg-onyx-surface/50';

export const stickyHeaderBase = 'sticky top-0 z-10 backdrop-blur-sm';

export const headVariants = cva(
  'text-left align-middle font-medium text-onyx-text-muted uppercase tracking-wider whitespace-nowrap',
  {
    variants: {
      size: {
        sm: 'h-8 px-3 text-[10px]',
        md: 'h-10 px-4 text-[11px]',
        lg: 'h-12 px-5 text-xs',
      },
      align: {
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
      },
    },
    defaultVariants: { size: 'md', align: 'left' },
  }
);

export const rowVariants = cva('border-b border-onyx-border-subtle transition-colors last:border-0', {
  variants: {
    hoverable: { true: 'hover:bg-onyx-text-primary/[0.03]', false: '' },
    striped: { true: 'even:bg-onyx-text-primary/[0.02]', false: '' },
    selected: { true: 'bg-onyx-accent/10 hover:bg-onyx-accent/15', false: '' },
    clickable: { true: 'cursor-pointer', false: '' },
  },
  defaultVariants: { hoverable: true, striped: false, selected: false, clickable: false },
});

export const cellVariants = cva('align-middle text-onyx-text-secondary', {
  variants: {
    size: {
      sm: 'px-3 py-1.5',
      md: 'px-4 py-3',
      lg: 'px-5 py-4',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    },
  },
  defaultVariants: { size: 'md', align: 'left' },
});

/** Vertical gridlines between cells. */
export const gridlinesBase =
  '[&_th]:border-r [&_td]:border-r [&_th]:border-onyx-border-subtle [&_td]:border-onyx-border-subtle [&_th:last-child]:border-r-0 [&_td:last-child]:border-r-0';

export const footerBase =
  'border-t border-onyx-border bg-onyx-surface/50 font-medium text-onyx-text-muted';

export const captionBase = 'mt-3 text-xs text-onyx-text-muted';
