'use client';
import * as React from 'react';
import {
  accordionRootVariants,
  accordionItemVariants,
  accordionTriggerStyles,
  accordionContentStyles,
  accordionInnerStyles,
  contentClipBase,
  iconBase,
  type AccordionVariant,
} from './Accordion.styles';
export type { AccordionVariant } from './Accordion.styles';
import { cn } from '../../utils/cn';
import { inertProps } from '../../utils/inert';
import { DisclosureIcon, type DisclosureIconKind } from '../../utils/DisclosureIcon';
export type { DisclosureIconKind } from '../../utils/DisclosureIcon';
import type { SlotClassNames } from '../../utils/slots';

export type AccordionSlot = 'base';
export type AccordionItemSlot = 'base';
export type AccordionTriggerSlot = 'base' | 'heading' | 'icon' | 'label';
export type AccordionContentSlot = 'base' | 'inner';

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'single' | 'multiple';
  collapsible?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  variant?: AccordionVariant;
  /** Marker shown on every trigger. */
  icon?: DisclosureIconKind;
  /** Which side the marker sits on. */
  iconPosition?: 'start' | 'end';
  /** Heading level wrapping each trigger, per the ARIA accordion pattern. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  classNames?: SlotClassNames<AccordionSlot>;
}

interface AccordionContextValue {
  type: 'single' | 'multiple';
  collapsible: boolean;
  value: string[];
  variant: AccordionVariant;
  icon: DisclosureIconKind;
  iconPosition: 'start' | 'end';
  headingLevel: 2 | 3 | 4 | 5 | 6;
  baseId: string;
  onItemOpen: (itemValue: string) => void;
  onItemClose: (itemValue: string) => void;
  /** Roving focus across the triggers, per the ARIA accordion pattern. */
  onTriggerKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const context = React.useContext(AccordionContext);
  if (!context) throw new Error('Accordion parts must be used within an Accordion');
  return context;
}

const ItemContext = React.createContext<{ value: string; disabled: boolean } | null>(null);

const normalizeValue = (value: string | string[] | undefined): string[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value];

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      type = 'single',
      collapsible = false,
      value: controlledValue,
      defaultValue,
      onValueChange,
      variant = 'default',
      icon = 'chevron',
      iconPosition = 'end',
      headingLevel = 3,
      children,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState<string[]>(
      normalizeValue(defaultValue)
    );
    const value = isControlled ? normalizeValue(controlledValue) : internalValue;
    const baseId = React.useId();
    const rootRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);

    const emit = (next: string[]) => {
      if (!isControlled) setInternalValue(next);
      onValueChange?.(type === 'single' ? (next[0] ?? '') : next);
    };

    const onItemOpen = (itemValue: string) =>
      emit(type === 'single' ? [itemValue] : [...value, itemValue]);

    const onItemClose = (itemValue: string) =>
      emit(
        type === 'single'
          ? collapsible
            ? []
            : value
          : value.filter((v) => v !== itemValue)
      );

    const onTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
      if (!keys.includes(event.key)) return;

      const triggers = [
        ...(rootRef.current?.querySelectorAll<HTMLButtonElement>(
          '[data-slot="trigger"]:not([disabled])'
        ) ?? []),
      ];
      const index = triggers.indexOf(event.currentTarget);
      if (index === -1) return;

      event.preventDefault();
      const next =
        event.key === 'ArrowDown'
          ? triggers[(index + 1) % triggers.length]
          : event.key === 'ArrowUp'
            ? triggers[(index - 1 + triggers.length) % triggers.length]
            : event.key === 'Home'
              ? triggers[0]
              : triggers[triggers.length - 1];
      next?.focus();
    };

    return (
      <AccordionContext.Provider
        value={{
          type,
          collapsible,
          value,
          variant,
          icon,
          iconPosition,
          headingLevel,
          baseId,
          onItemOpen,
          onItemClose,
          onTriggerKeyDown,
        }}
      >
        <div
          ref={rootRef}
          data-slot="base"
          data-variant={variant}
          className={cn(accordionRootVariants({ variant }), classNames?.base, className)}
          {...props}
        >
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
  classNames?: SlotClassNames<AccordionItemSlot>;
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, disabled = false, children, className, classNames, ...props }, ref) => {
    const { value: open, variant } = useAccordion();
    const isOpen = open.includes(value);

    return (
      <ItemContext.Provider value={{ value, disabled }}>
        <div
          ref={ref}
          data-slot="item"
          data-value={value}
          data-state={isOpen ? 'open' : 'closed'}
          data-disabled={disabled || undefined}
          className={cn(accordionItemVariants({ variant }), classNames?.base, className)}
          {...props}
        >
          {children}
        </div>
      </ItemContext.Provider>
    );
  }
);
AccordionItem.displayName = 'AccordionItem';

export interface AccordionTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Overrides the Accordion's marker for this trigger. */
  icon?: DisclosureIconKind;
  classNames?: SlotClassNames<AccordionTriggerSlot>;
}

export const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ icon, children, className, classNames, onClick, onKeyDown, ...props }, ref) => {
    const ctx = useAccordion();
    const item = React.useContext(ItemContext);
    const value = item?.value;
    const disabled = item?.disabled ?? false;
    const isOpen = value !== undefined && ctx.value.includes(value);

    const Heading = `h${ctx.headingLevel}` as 'h3';
    const triggerId = `${ctx.baseId}-trigger-${value ?? ''}`;
    const panelId = `${ctx.baseId}-panel-${value ?? ''}`;

    return (
      // The pattern wants each trigger to be the only content of a heading, so
      // assistive tech can list the sections.
      <Heading data-slot="heading" className={cn('m-0', classNames?.heading)}>
        <button
          ref={ref}
          type="button"
          id={triggerId}
          disabled={disabled}
          data-slot="trigger"
          data-state={isOpen ? 'open' : 'closed'}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={(e) => {
            if (disabled || value === undefined) return;
            if (isOpen) ctx.onItemClose(value);
            else ctx.onItemOpen(value);
            onClick?.(e);
          }}
          onKeyDown={(e) => {
            ctx.onTriggerKeyDown(e);
            onKeyDown?.(e);
          }}
          className={accordionTriggerStyles({
            iconPosition: ctx.iconPosition,
            className: cn(classNames?.base, className),
          })}
          {...props}
        >
          <span data-slot="label" className={cn('min-w-0 flex-1', classNames?.label)}>
            {children}
          </span>
          <DisclosureIcon
            kind={icon ?? ctx.icon}
            open={isOpen}
            className={cn(iconBase, classNames?.icon)}
          />
        </button>
      </Heading>
    );
  }
);
AccordionTrigger.displayName = 'AccordionTrigger';

export interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  classNames?: SlotClassNames<AccordionContentSlot>;
}

export const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ children, className, classNames, ...props }, ref) => {
    const ctx = useAccordion();
    const item = React.useContext(ItemContext);
    const value = item?.value;
    const isOpen = value !== undefined && ctx.value.includes(value);

    const triggerId = `${ctx.baseId}-trigger-${value ?? ''}`;
    const panelId = `${ctx.baseId}-panel-${value ?? ''}`;

    return (
      <div
        ref={ref}
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        data-slot="content"
        data-state={isOpen ? 'open' : 'closed'}
        // Stays mounted so the height can transition; `inert` keeps a collapsed
        // panel out of the tab order and the accessibility tree.
        {...inertProps(!isOpen)}
        className={accordionContentStyles(isOpen, cn(classNames?.base, className))}
        {...props}
      >
        <div className={contentClipBase}>
          <div data-slot="inner" className={accordionInnerStyles(classNames?.inner)}>
            {children}
          </div>
        </div>
      </div>
    );
  }
);
AccordionContent.displayName = 'AccordionContent';
