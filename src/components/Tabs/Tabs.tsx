"use client";
import * as React from 'react';
import { tabsListVariants, tabsTriggerVariants, contentBase, type TabsOrientation } from './Tabs.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type TabsSlot = 'base';
export type TabsListSlot = 'base';
export type TabsTriggerSlot = 'base';
export type TabsContentSlot = 'base';

export interface TabsProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
  children: React.ReactNode;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<TabsSlot>;
}

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
  orientation: TabsOrientation;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs parts must be used within a Tabs component');
  }
  return context;
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ value: controlledValue, defaultValue, onValueChange, orientation = 'horizontal', children, className, classNames, ...props }, ref) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue || '');

    const value = isControlled ? controlledValue : internalValue;

    const handleValueChange = (newValue: string) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <TabsContext.Provider value={{ value, onValueChange: handleValueChange, orientation }}>
        <div
          ref={ref}
          data-slot="base"
          data-orientation={orientation}
          className={cn('w-full', orientation === 'vertical' && 'flex gap-4', classNames?.base, className)}
          {...props}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = 'Tabs';

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Defaults to the orientation set on the parent `<Tabs>`. */
  orientation?: TabsOrientation;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<TabsListSlot>;
}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ orientation, className, classNames, ...props }, ref) => {
    const { orientation: inherited } = useTabs();
    const resolved = orientation ?? inherited;
    return (
      <div
        ref={ref}
        role="tablist"
        data-slot="list"
        data-orientation={resolved}
        className={tabsListVariants({ orientation: resolved, className: cn(classNames?.base, className) })}
        {...props}
      />
    );
  }
);
TabsList.displayName = 'TabsList';

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<TabsTriggerSlot>;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, children, className, classNames, onClick, ...props }, ref) => {
    const { value: selectedValue, onValueChange } = useTabs();
    const isActive = selectedValue === value;

    return (
      <button
        ref={ref}
        role="tab"
        type="button"
        aria-selected={isActive}
        data-slot="trigger"
        data-state={isActive ? 'active' : 'inactive'}
        className={tabsTriggerVariants({ active: isActive, className: cn(classNames?.base, className) })}
        onClick={(e) => {
          onValueChange(value);
          onClick?.(e);
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);
TabsTrigger.displayName = 'TabsTrigger';

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<TabsContentSlot>;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, children, className, classNames, ...props }, ref) => {
    const { value: selectedValue } = useTabs();
    const isActive = selectedValue === value;

    if (!isActive) return null;

    return (
      <div ref={ref} role="tabpanel" data-slot="content" className={cn(contentBase, classNames?.base, className)} {...props}>
        {children}
      </div>
    );
  }
);
TabsContent.displayName = 'TabsContent';
