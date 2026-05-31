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
  type StepperOrientation,
  type StepperStatus,
} from './Stepper.styles';

export interface Step {
  title: string;
  description?: string;
}

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: Step[];
  currentStep: number;
  orientation?: StepperOrientation;
}

export const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ steps, currentStep, orientation = 'horizontal', className, ...props }, ref) => {
    return (
      <div ref={ref} className={stepperRootVariants({ orientation, className })} {...props}>
        {steps.map((step, index) => {
          const status = index < currentStep ? 'completed' : index === currentStep ? 'current' : 'pending';
          const isLast = index === steps.length - 1;

          return (
            <div key={index} className={stepperStepVariants({ orientation })}>
              <div className="flex items-center gap-3">
                <div className={stepperIndicatorVariants({ status: status as StepperStatus })}>
                  {status === 'completed' ? (
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                      <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <div className={orientation === 'horizontal' ? 'hidden sm:block text-center' : ''}>
                  <p className={stepperTitleStyles({ status })}>{step.title}</p>
                  {step.description && <p className={descriptionBase}>{step.description}</p>}
                </div>
              </div>
              {orientation === 'horizontal' && (
                <div className="mt-2 text-center sm:hidden">
                  <p className={stepperTitleStyles({ status })}>{step.title}</p>
                  {step.description && <p className={descriptionBase}>{step.description}</p>}
                </div>
              )}
              {!isLast && (
                <div
                  className={connectorBase + ' ' + connectorOrientations[orientation ?? 'horizontal']}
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
