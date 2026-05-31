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

export interface CommandProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  placeholder?: string;
}

interface CommandContextValue {
  search: string;
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  registerItem: () => number;
  itemCount: number;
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
  const [search, setSearch] = React.useState('');
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const itemCountRef = React.useRef(0);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      itemCountRef.current = 0;
      setSelectedIndex(0);
      setSearch('');
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const registerItem = React.useCallback(() => {
    itemCountRef.current += 1;
    return itemCountRef.current - 1;
  }, []);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <CommandContext.Provider
        value={{ search, selectedIndex, setSelectedIndex, registerItem, itemCount: itemCountRef.current }}
      >
        <div className={commandDialogStyles()}>
          <CommandInput placeholder={placeholder} value={search} onValueChange={setSearch} />
          {children}
        </div>
      </CommandContext.Provider>
    </div>,
    document.body
  );
}

export interface CommandInputProps {
  placeholder?: string;
  value: string;
  onValueChange: (value: string) => void;
}

export function CommandInput({ placeholder, value, onValueChange }: CommandInputProps) {
  const { setSelectedIndex } = useCommand();

  React.useEffect(() => {
    setSelectedIndex(0);
  }, [value, setSelectedIndex]);

  return (
    <div className="flex items-center border-b border-veil-border-subtle px-3">
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4 text-veil-text-muted mr-2">
        <path d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
      <input
        type="text"
        className={commandInputStyles()}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        autoFocus
      />
    </div>
  );
}

export interface CommandListProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CommandList = React.forwardRef<HTMLDivElement, CommandListProps>(
  ({ children, className, ...props }, ref) => {
    const { selectedIndex, setSelectedIndex, itemCount } = useCommand();

    React.useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((selectedIndex + 1) % Math.max(1, itemCount));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((selectedIndex - 1 + Math.max(1, itemCount)) % Math.max(1, itemCount));
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex, setSelectedIndex, itemCount]);

    return (
      <div ref={ref} className={commandListStyles(className)} {...props}>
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
      <div ref={ref} className={commandGroupStyles(className)} {...props}>
        {heading && <div className={commandGroupHeadingStyles()}>{heading}</div>}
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
    const { search, selectedIndex, setSelectedIndex, registerItem } = useCommand();
    const index = React.useRef(registerItem());
    const isSelected = index.current === selectedIndex;

    const text = React.Children.toArray(children)
      .map((c) => (typeof c === 'string' ? c : ''))
      .join('');
    const visible = !search || text.toLowerCase().includes(search.toLowerCase());

    React.useEffect(() => {
      const handleEnter = (e: KeyboardEvent) => {
        if (e.key === 'Enter' && isSelected && visible && onSelect) {
          onSelect();
        }
      };
      document.addEventListener('keydown', handleEnter);
      return () => document.removeEventListener('keydown', handleEnter);
    }, [isSelected, visible, onSelect]);

    if (!visible) return null;

    return (
      <div
        ref={ref}
        className={commandItemStyles({ selected: isSelected, className })}
        onMouseEnter={() => setSelectedIndex(index.current)}
        onClick={onSelect}
        data-selected={isSelected}
        {...props}
      >
        {children}
        {shortcut && <span className={commandShortcutStyles()}>{shortcut}</span>}
      </div>
    );
  }
);
CommandItem.displayName = 'CommandItem';

export interface CommandEmptyProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CommandEmpty = React.forwardRef<HTMLDivElement, CommandEmptyProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={commandEmptyStyles(className)} {...props} />;
  }
);
CommandEmpty.displayName = 'CommandEmpty';
