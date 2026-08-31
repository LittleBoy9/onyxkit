"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  commandDialogStyles,
  commandInputStyles,
  commandListStyles,
  commandGroupStyles,
  commandGroupHeadingStyles,
  commandItemStyles,
  commandEmptyStyles,
  commandShortcutStyles,
} from './Command.styles';
import { useFocusTrap } from '../../utils/useFocusTrap';

export interface CommandProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  placeholder?: string;
}

interface CommandContextValue {
  search: string;
  /** Marks one option active and clears the previous one. */
  selectElement: (el: HTMLElement | null) => void;
}

const CommandContext = React.createContext<CommandContextValue | null>(null);

function useCommand() {
  const context = React.useContext(CommandContext);
  if (!context) {
    throw new Error('Command parts must be used within a Command');
  }
  return context;
}

export function Command({ open, onClose, children, placeholder = 'Type a command or search...' }: CommandProps) {
  if (!open) return null;
  // Mounting the dialog only while open means its search state resets on each
  // open without an effect having to clear it.
  return createPortal(
    <CommandDialog onClose={onClose} placeholder={placeholder}>
      {children}
    </CommandDialog>,
    document.body
  );
}

function CommandDialog({
  onClose,
  placeholder,
  children,
}: {
  onClose: () => void;
  placeholder: string;
  children: React.ReactNode;
}) {
  const [search, setSearch] = React.useState('');
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Selection lives on the DOM (`data-selected`), which the item styles already
  // key off. That keeps the active option in true document order for free, and
  // means filtered-out items simply aren't navigable — no index bookkeeping.
  const getItems = React.useCallback(
    () => Array.from(containerRef.current?.querySelectorAll<HTMLElement>('[data-slot="item"]') ?? []),
    []
  );

  const selectElement = React.useCallback(
    (el: HTMLElement | null) => {
      for (const item of getItems()) {
        item.removeAttribute('data-selected');
        // aria-selected mirrors data-selected so assistive tech follows the
        // same active option the styles highlight.
        item.setAttribute('aria-selected', 'false');
      }
      if (el) {
        el.setAttribute('data-selected', 'true');
        el.setAttribute('aria-selected', 'true');
        // Optional call: scrollIntoView is absent in jsdom and other
        // non-browser DOMs, and an unguarded call throws through the render.
        el.scrollIntoView?.({ block: 'nearest' });
      }
    },
    [getItems]
  );

  const move = React.useCallback(
    (delta: number) => {
      const items = getItems();
      if (items.length === 0) return;
      const current = items.findIndex((el) => el.dataset.selected === 'true');
      const next = (current + delta + items.length) % items.length;
      selectElement(items[next]);
    },
    [getItems, selectElement]
  );

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        move(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        move(-1);
      } else if (e.key === 'Enter') {
        const active = getItems().find((el) => el.dataset.selected === 'true');
        if (active) {
          e.preventDefault();
          active.click();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose, move, getItems]);

  // The palette declared no modal contract: Tab walked out behind the
  // overlay and closing dropped focus on <body>. autoFocus only handled the
  // way in.
  useFocusTrap({ open: true, containerRef });

  // Keep a valid selection as the filtered list changes.
  React.useEffect(() => {
    const items = getItems();
    if (items.length > 0 && !items.some((el) => el.dataset.selected === 'true')) {
      selectElement(items[0]);
    }
  }, [search, getItems, selectElement]);

  return (
    <div data-slot="base" className="fixed inset-0 z-50">
      <div
        data-slot="overlay"
        className="fixed inset-0 bg-onyx-overlay-strong backdrop-blur-sm"
        onClick={onClose}
      />
      <CommandContext.Provider value={{ search, selectElement }}>
        <div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          data-slot="dialog"
          className={commandDialogStyles()}
        >
          <CommandInput placeholder={placeholder} value={search} onValueChange={setSearch} />
          {children}
        </div>
      </CommandContext.Provider>
    </div>
  );
}

export interface CommandInputProps {
  placeholder?: string;
  value: string;
  onValueChange: (value: string) => void;
}

export function CommandInput({ placeholder, value, onValueChange }: CommandInputProps) {
  return (
    <div data-slot="inputWrapper" className="flex items-center border-b border-onyx-border-subtle px-3">
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4 text-onyx-text-muted mr-2">
        <path d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
      <input
        autoFocus
        data-slot="input"
        className={commandInputStyles()}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
      />
    </div>
  );
}

export interface CommandListProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CommandList = React.forwardRef<HTMLDivElement, CommandListProps>(
  ({ children, className, ...props }, ref) => {
    return (
      // role="option" on the items was orphaned — without a listbox owner
      // assistive tech ignores the role entirely.
      <div
        ref={ref}
        role="listbox"
        aria-label="Commands"
        data-slot="list"
        className={commandListStyles(className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
CommandList.displayName = 'CommandList';

export interface CommandGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string;
}

export const CommandGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>(
  ({ heading, children, className, ...props }, ref) => {
    return (
      <div ref={ref} data-slot="group" className={commandGroupStyles(className)} {...props}>
        {heading && <div data-slot="groupHeading" className={commandGroupHeadingStyles()}>{heading}</div>}
        {children}
      </div>
    );
  }
);
CommandGroup.displayName = 'CommandGroup';

export interface CommandItemProps extends React.HTMLAttributes<HTMLDivElement> {
  shortcut?: string;
  onSelect?: () => void;
}

export const CommandItem = React.forwardRef<HTMLDivElement, CommandItemProps>(
  ({ shortcut, onSelect, children, className, ...props }, ref) => {
    const { search, selectElement } = useCommand();

    const text = React.Children.toArray(children)
      .map((c) => (typeof c === 'string' ? c : ''))
      .join('');
    const visible = !search || text.toLowerCase().includes(search.toLowerCase());

    if (!visible) return null;

    return (
      <div
        ref={ref}
        data-slot="item"
        role="option"
        aria-selected={false}
        className={commandItemStyles({ className })}
        onMouseEnter={(e) => selectElement(e.currentTarget)}
        onClick={onSelect}
        {...props}
      >
        {children}
        {shortcut && <span data-slot="shortcut" className={commandShortcutStyles()}>{shortcut}</span>}
      </div>
    );
  }
);
CommandItem.displayName = 'CommandItem';

export interface CommandEmptyProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CommandEmpty = React.forwardRef<HTMLDivElement, CommandEmptyProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} data-slot="empty" className={commandEmptyStyles(className)} {...props} />;
  }
);
CommandEmpty.displayName = 'CommandEmpty';
