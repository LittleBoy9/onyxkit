import { cva, type VariantProps } from 'class-variance-authority';

export const radioGroupVariants = cva(
  'flex',
  {
    variants: {
      orientation: {
        horizontal: 'flex-row gap-4',
        vertical: 'flex-col gap-2.5',
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  }
);

export type RadioGroupOrientation = VariantProps<typeof radioGroupVariants>['orientation'];

export const radioItemBase =
  'peer h-4 w-4 shrink-0 rounded-full border bg-transparent transition-all duration-150 appearance-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 border-veil-border-strong hover:border-veil-accent/50 checked:border-veil-accent checked:bg-veil-accent checked:ring-2 checked:ring-veil-accent/30 checked:ring-offset-2 checked:ring-offset-veil-ink';

export const labelBase = 'text-sm text-veil-text-secondary cursor-pointer select-none';
export const wrapperBase = 'inline-flex items-center gap-2.5';
