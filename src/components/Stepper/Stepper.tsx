"use client";
import * as React from 'react';
import {
  stepperRootVariants,
  stepperStepVariants,
  stepperIndicatorVariants,
  stepperTitleStyles,
  descriptionBase,
  connectorBase,
  connectorOrientations,
  connectorStatusStyles,
  type StepperOrientation,
  type StepperStatus,
} from './Stepper.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type StepperSlot =
  | 'base' | 'step' | 'indicator' | 'content' | 'title' | 'description' | 'connector';

export interface Step {
  title: string;
  description?: string;
}

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: Step[];
  currentStep: number;
  orientation?: StepperOrientation;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<StepperSlot>;
}

export const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ steps, currentStep, orientation = 'horizontal', className, classNames, ...props }, ref) => {
    return (
      <div ref={ref} data-slot="base" className={stepperRootVariants({ orientation, className: cn(classNames?.base, className) })} {...props}>
        {steps.map((step, index) => {
          const status = index < currentStep ? 'completed' : index === currentStep ? 'current' : 'pending';
          const isLast = index === steps.length - 1;

          return (
            <div key={index} data-slot="step" className={cn(stepperStepVariants({ orientation }), classNames?.step)}>
              <div className={cn('flex gap-3', orientation === 'vertical' ? 'items-center' : 'flex-col items-center')}>
                <div data-slot="indicator" className={cn(stepperIndicatorVariants({ status: status as StepperStatus }), classNames?.indicator)}>
                  {status === 'completed' ? (
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                      <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <div data-slot="content" className={cn(orientation === 'horizontal' && 'px-2', classNames?.content)}>
                  <p data-slot="title" className={cn(stepperTitleStyles({ status }), classNames?.title)}>{step.title}</p>
                  {step.description && <p data-slot="description" className={cn(descriptionBase, classNames?.description)}>{step.description}</p>}
                </div>
              </div>
              {!isLast && (
                <div
                  data-slot="connector"
                  data-state={status === 'completed' ? 'completed' : 'incomplete'}
                  className={cn(
                    connectorBase,
                    connectorOrientations[orientation ?? 'horizontal'],
                    connectorStatusStyles(status === 'completed'),
                    classNames?.connector
                  )}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }
);

Stepper.displayName = 'Stepper';
