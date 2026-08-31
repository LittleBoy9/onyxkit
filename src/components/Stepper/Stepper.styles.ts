import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const stepperRootVariants = cva(
  'flex',
  {
    variants: {
      orientation: {
        horizontal: 'flex-row items-start',
        vertical: 'flex-col gap-6',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

export const stepperStepVariants = cva(
  'relative flex',
  {
    variants: {
      orientation: {
        horizontal: 'flex-1 flex-col items-center gap-2 text-center',
        vertical: 'flex-row items-start gap-4',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

export type StepperOrientation = VariantProps<typeof stepperRootVariants>['orientation'];

export const stepperIndicatorVariants = cva(
  'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors',
  {
    variants: {
      status: {
        completed: 'bg-veil-accent text-veil-accent-ink',
        current: 'bg-veil-surface-elevated text-veil-accent border border-veil-accent/50',
        pending: 'bg-veil-surface-elevated text-veil-text-muted border border-veil-border-strong',
      },
    },
    defaultVariants: {
      status: 'pending',
    },
  }
);

export type StepperStatus = VariantProps<typeof stepperIndicatorVariants>['status'];

const titleBase = 'text-sm font-medium';

export function stepperTitleStyles({ status }: { status: StepperStatus }): string {
  return cn(
    titleBase,
    status === 'completed' && 'text-veil-text-primary',
    status === 'current' && 'text-veil-accent',
    status === 'pending' && 'text-veil-text-muted'
  );
}

export const descriptionBase = 'text-xs text-veil-text-muted mt-0.5';

/**
 * The connector is absolutely positioned off the *indicator's* centre, which is
 * why the horizontal step must centre its indicator — a 50%-based offset cannot
 * track an indicator that sits beside variable-width text.
 *
 * Vertical offsets are measured from the step's own edges rather than from a
 * percentage of its height, so steps of differing heights (some with a
 * description, some without) still join up. The 1.5rem it reaches past the
 * bottom edge is the root's `gap-6`.
 */
export const connectorBase = 'absolute transition-colors';

export const connectorOrientations: Record<string, string> = {
  horizontal: 'top-4 left-[calc(50%+1.25rem)] right-[calc(-50%+1.25rem)] h-px',
  vertical: 'left-4 top-9 -bottom-5 w-px',
};

/** Filled behind completed steps so the bar reads as progress, not decoration. */
export function connectorStatusStyles(completed: boolean): string {
  return completed ? 'bg-veil-accent' : 'bg-veil-border-strong';
}
