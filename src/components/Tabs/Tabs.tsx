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
  baseId: string;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs parts must be used within a Tabs component');
  }
  return context;
}

// Whitespace is not allowed inside an id that an aria-* idref list points at.
const idFor = (baseId: string, part: 'trigger' | 'content', value: string) =>
  `${baseId}-${part}-${value.replace(/\s+/g, '-')}`;

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ value: controlledValue, defaultValue, onValueChange, orientation = 'horizontal', children, className, classNames, ...props }, ref) => {
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue || '');
    const baseId = React.useId();

    const value = isControlled ? controlledValue : internalValue;

    const handleValueChange = (newValue: string) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <TabsContext.Provider value={{ value, onValueChange: handleValueChange, orientation, baseId }}>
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
  ({ orientation, className, classNames, onKeyDown, ...props }, ref) => {
    const { orientation: inherited } = useTabs();
    const resolved = orientation ?? inherited;

    // Roving focus: only the selected tab is in the Tab order, and the arrow
    // keys (plus Home/End) move between tabs, activating the one they land on.
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      const list = e.currentTarget;
      const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')].filter(
        (tab) => !tab.disabled && tab.closest('[role="tablist"]') === list
      );
      const index = tabs.indexOf(e.target as HTMLButtonElement);
      if (index === -1) return;

      const vertical = resolved === 'vertical';
      const rtl = !vertical && getComputedStyle(list).direction === 'rtl';
      const prevKey = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
      const nextKey = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';

      let next: number;
      if (e.key === nextKey) next = (index + 1) % tabs.length;
      else if (e.key === prevKey) next = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;

      e.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    };

    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation={resolved ?? undefined}
        data-slot="list"
        data-orientation={resolved}
        className={tabsListVariants({ orientation: resolved, className: cn(classNames?.base, className) })}
        onKeyDown={handleKeyDown}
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
    const { value: selectedValue, onValueChange, baseId } = useTabs();
    const isActive = selectedValue === value;

    return (
      <button
        ref={ref}
        role="tab"
        type="button"
        id={idFor(baseId, 'trigger', value)}
        aria-selected={isActive}
        // Inactive panels are unmounted, so only the selected tab has a panel to
        // point at; an idref to a missing element is invalid ARIA.
        aria-controls={isActive ? idFor(baseId, 'content', value) : undefined}
        // With nothing selected yet, keep every tab reachable rather than none.
        tabIndex={isActive || !selectedValue ? 0 : -1}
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
    const { value: selectedValue, baseId } = useTabs();
    const isActive = selectedValue === value;

    if (!isActive) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={idFor(baseId, 'content', value)}
        aria-labelledby={idFor(baseId, 'trigger', value)}
        data-slot="content"
        className={cn(contentBase, classNames?.base, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TabsContent.displayName = 'TabsContent';
