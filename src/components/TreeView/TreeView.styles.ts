import { cva, type VariantProps } from '../../utils/cva';

export const treeRootVariants = cva('w-full outline-none', {
  variants: {
    size: { sm: 'text-xs', md: 'text-sm', lg: 'text-[15px]' },
  },
  defaultVariants: { size: 'md' },
});

export type TreeViewSize = NonNullable<VariantProps<typeof treeRootVariants>['size']>;

export const nodeVariants = cva(
  'group/node relative flex w-full items-center gap-1.5 rounded-veil text-veil-text-secondary transition-colors select-none',
  {
    variants: {
      size: {
        sm: 'px-1.5 py-1',
        md: 'px-2 py-1.5',
        lg: 'px-2.5 py-2',
      },
      selected: {
        true: 'bg-veil-accent/12 text-veil-text-primary',
        false: 'hover:bg-veil-text-primary/[0.04] hover:text-veil-text-primary',
      },
      disabled: {
        true: 'pointer-events-none opacity-40',
        false: 'cursor-pointer',
      },
      focused: { true: '', false: '' },
    },
    compoundVariants: [
      {
        focused: true,
        class: 'ring-[1.5px] ring-veil-accent/70 ring-offset-1 ring-offset-veil-ink',
      },
    ],
    defaultVariants: { size: 'md', selected: false, disabled: false, focused: false },
  }
);

export const expanderVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-veil-xs text-veil-text-muted transition-all duration-150 hover:bg-veil-text-primary/[0.08] hover:text-veil-text-primary',
  {
    variants: {
      size: { sm: 'h-4 w-4', md: 'h-5 w-5', lg: 'h-5 w-5' },
      expanded: { true: 'rotate-90', false: 'rotate-0' },
    },
    defaultVariants: { size: 'md', expanded: false },
  }
);

export const iconVariants = cva('shrink-0 text-veil-text-muted', {
  variants: { size: { sm: 'h-3.5 w-3.5', md: 'h-4 w-4', lg: 'h-[18px] w-[18px]' } },
  defaultVariants: { size: 'md' },
});

export const labelBase = 'truncate';

/** Highlighted run inside a label when a filter is active. */
export const matchBase = 'rounded-[2px] bg-veil-warning/25 text-veil-text-primary';

export const trailingBase = 'ml-auto shrink-0 pl-2 text-xs text-veil-text-muted';

export const checkboxBase =
  'h-3.5 w-3.5 shrink-0 cursor-pointer appearance-none rounded-veil-xs border border-veil-border-strong bg-transparent transition-colors checked:border-veil-accent checked:bg-veil-accent indeterminate:border-veil-accent indeterminate:bg-veil-accent';

/** Vertical guide line marking each level of nesting. */
export const guideBase =
  'pointer-events-none absolute inset-y-0 w-px bg-veil-border-subtle';

export const emptyBase = 'px-2 py-6 text-center text-veil-text-muted';
