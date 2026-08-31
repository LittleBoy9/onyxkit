import { cva } from 'class-variance-authority';

export const checkboxVariants = cva(
  'peer h-4 w-4 shrink-0 rounded border bg-transparent transition-all duration-150 appearance-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 border-veil-border-strong hover:border-veil-accent/50 checked:bg-veil-accent checked:border-veil-accent checked:hover:bg-veil-accent-hover',
  {
    variants: {
      indeterminate: {
        true: 'bg-veil-accent border-veil-accent',
        false: '',
      },
    },
    defaultVariants: {
      indeterminate: false,
    },
  }
);

export const checkIconBase =
  'pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-veil-accent-ink opacity-0 peer-checked:opacity-100 transition-opacity';

export const indeterminateIconBase =
  'pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-veil-accent-ink opacity-0 peer-indeterminate:opacity-100 transition-opacity';

export const labelBase = 'text-sm text-veil-text-secondary cursor-pointer select-none';
export const wrapperBase = 'inline-flex items-center gap-2.5';
