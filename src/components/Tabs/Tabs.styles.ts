import { cva, type VariantProps } from 'class-variance-authority';

export const tabsListVariants = cva(
  'inline-flex items-center gap-1 rounded-veil bg-veil-surface/50 p-1 border border-veil-border-subtle',
  {
    variants: {
      orientation: {
        horizontal: 'h-10',
        vertical: 'flex-col h-auto',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

export type TabsOrientation = VariantProps<typeof tabsListVariants>['orientation'];

export const tabsTriggerVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-veil px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      active: {
        true: 'bg-veil-surface-elevated text-veil-text-primary shadow-sm',
        false: 'text-veil-text-muted hover:text-veil-text-primary hover:bg-veil-text-primary/[0.03]',
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

export const contentBase = 'mt-2 focus-visible:outline-none';
