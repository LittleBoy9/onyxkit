"use client";
import * as React from 'react';
import {
  accordionRootVariants,
  accordionItemStyles,
  accordionTriggerStyles,
  accordionContentStyles,
  accordionInnerStyles,
  type AccordionVariant,
} from './Accordion.styles';
import { cn } from '../../utils/cn';

export interface AccordionProps {
  type?: 'single' | 'multiple';
  collapsible?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  variant?: AccordionVariant;
  children: React.ReactNode;
}

interface AccordionContextValue {
  type: 'single' | 'multiple';
  collapsible: boolean;
  value: string[];
  onItemOpen: (itemValue: string) => void;
  onItemClose: (itemValue: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const context = React.useContext(AccordionContext);
  if (!context) {
    throw new Error('Accordion parts must be used within an Accordion');
  }
  return context;
}

function normalizeValue(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps & React.HTMLAttributes<HTMLDivElement>>(
  (
    {
      type = 'single',
      collapsible = false,
      value: controlledValue,
      defaultValue,
      onValueChange,
      children,
      variant = 'default',
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState<string[]>(normalizeValue(defaultValue));

    const value = isControlled ? normalizeValue(controlledValue) : internalValue;

    const handleItemOpen = (itemValue: string) => {
      let newValue: string[];
      if (type === 'single') {
        newValue = [itemValue];
      } else {
        newValue = [...value, itemValue];
      }

      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(type === 'single' ? newValue[0] || '' : newValue);
    };

    const handleItemClose = (itemValue: string) => {
      let newValue: string[];
      if (type === 'single') {
        newValue = collapsible ? [] : value;
      } else {
        newValue = value.filter((v) => v !== itemValue);
      }

      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(type === 'single' ? newValue[0] || '' : newValue);
    };

    return (
      <AccordionContext.Provider
        value={{ type, collapsible, value, onItemOpen: handleItemOpen, onItemClose: handleItemClose }}
      >
        <div ref={ref} className={accordionRootVariants({ variant, className })} {...props}>
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = 'Accordion';

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, disabled, children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={accordionItemStyles(className)} data-value={value} {...props}>
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child as React.ReactElement<any>, { value, disabled });
          }
          return child;
        })}
      </div>
    );
  }
);
AccordionItem.displayName = 'AccordionItem';

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value?: string;
  disabled?: boolean;
}

export const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ value, disabled, children, className, onClick, ...props }, ref) => {
    const { value: openValues, onItemOpen, onItemClose } = useAccordion();
    const isOpen = value !== undefined && openValues.includes(value);

    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        className={accordionTriggerStyles(className)}
        onClick={(e) => {
          if (disabled) return;
          if (isOpen) {
            onItemClose(value!);
          } else {
            onItemOpen(value!);
          }
          onClick?.(e);
        }}
        aria-expanded={isOpen}
        {...props}
      >
        {children}
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          className={cn('h-4 w-4 text-veil-text-muted transition-transform duration-200', isOpen && 'rotate-180')}
        >
          <path d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    );
  }
);
AccordionTrigger.displayName = 'AccordionTrigger';

interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
}

export const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ value, children, className, ...props }, ref) => {
    const { value: openValues } = useAccordion();
    const isOpen = value !== undefined && openValues.includes(value);

    if (!isOpen) return null;

    return (
      <div ref={ref} data-state={isOpen ? 'open' : 'closed'} className={accordionContentStyles(className)} {...props}>
        <div className={accordionInnerStyles()}>{children}</div>
      </div>
    );
  }
);
AccordionContent.displayName = 'AccordionContent';
