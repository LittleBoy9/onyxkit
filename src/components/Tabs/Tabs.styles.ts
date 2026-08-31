import { cva, type VariantProps } from 'class-variance-authority';

export const tabsListVariants = cva(
  'inline-flex items-center gap-1 rounded-onyx bg-onyx-surface/50 p-1 border border-onyx-border-subtle',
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
  'inline-flex items-center justify-center whitespace-nowrap rounded-onyx px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-onyx-ink disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      active: {
        true: 'bg-onyx-surface-elevated text-onyx-text-primary shadow-sm',
        false: 'text-onyx-text-muted hover:text-onyx-text-primary hover:bg-onyx-text-primary/[0.03]',
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

export const contentBase = 'mt-2 focus-visible:outline-none';
