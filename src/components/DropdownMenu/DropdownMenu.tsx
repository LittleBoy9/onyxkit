"use client";
import * as React from 'react';
import {
  dropdownMenuTriggerStyles,
  dropdownMenuContentStyles,
  dropdownMenuItemStyles,
  dropdownMenuSeparatorStyles,
  dropdownMenuLabelStyles,
  dropdownMenuShortcutStyles,
} from './DropdownMenu.styles';
import { cn } from '../../utils/cn';
import { useMenuKeyboard } from '../../utils/useMenuKeyboard';

export interface DropdownMenuProps {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface DropdownMenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
}

const DropdownMenuContext = React.createContext<DropdownMenuContextValue | null>(null);

function useDropdownMenu() {
  const context = React.useContext(DropdownMenuContext);
  if (!context) {
    throw new Error('DropdownMenu parts must be used within a DropdownMenu');
  }
  return context;
}

export const DropdownMenu = React.forwardRef<HTMLDivElement, DropdownMenuProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ open: controlledOpen, defaultOpen = false, onOpenChange, children, className, ...props }, ref) => {
    const isControlled = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const triggerRef = React.useRef<HTMLButtonElement | null>(null);

    const open = isControlled ? controlledOpen : internalOpen;

    const handleOpenChange = (value: boolean) => {
      if (!isControlled) {
        setInternalOpen(value);
      }
      onOpenChange?.(value);
    };

    return (
      <DropdownMenuContext.Provider value={{ open, onOpenChange: handleOpenChange, triggerRef }}>
        <div ref={ref} data-slot="base" className={cn('relative inline-block', className)} {...props}>
          {children}
        </div>
      </DropdownMenuContext.Provider>
    );
  }
);
DropdownMenu.displayName = 'DropdownMenu';

export interface DropdownMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const DropdownMenuTrigger = React.forwardRef<HTMLButtonElement, DropdownMenuTriggerProps>(
  ({ children, className, onClick, ...props }, ref) => {
    const { open, onOpenChange, triggerRef } = useDropdownMenu();

    // Merged in a stable callback: the menu needs the node to return focus to
    // it, and the consumer's ref still has to receive it.
    const setRef = React.useCallback(
      (node: HTMLButtonElement | null) => {
        triggerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      },
      [ref, triggerRef]
    );

    return (
      <button
        ref={setRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        data-slot="trigger" className={dropdownMenuTriggerStyles(className)}
        onClick={(e) => {
          onOpenChange(!open);
          onClick?.(e);
        }}
        onKeyDown={(e) => {
          // Opening from the keyboard should land you on the first item.
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            onOpenChange(true);
          }
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);
DropdownMenuTrigger.displayName = 'DropdownMenuTrigger';

export interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DropdownMenuContent = React.forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  ({ children, className, ...props }, ref) => {
    const { open, onOpenChange, triggerRef } = useDropdownMenu();
    const contentRef = React.useRef<HTMLDivElement>(null);
    const { onKeyDown } = useMenuKeyboard({
      open,
      containerRef: contentRef,
      onClose: () => onOpenChange(false),
      returnFocusRef: triggerRef,
    });

    React.useImperativeHandle(ref, () => contentRef.current!);

    React.useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
          onOpenChange(false);
        }
      }

      if (open) {
        document.addEventListener('mousedown', handleClickOutside);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [open, onOpenChange]);

    if (!open) return null;

    return (
      <div
        ref={contentRef}
        role="menu"
        tabIndex={-1}
        onKeyDown={onKeyDown}
        data-slot="content" className={cn('absolute top-full left-0 mt-1', dropdownMenuContentStyles(className))}
        {...props}
      >
        {children}
      </div>
    );
  }
);
DropdownMenuContent.displayName = 'DropdownMenuContent';

export interface DropdownMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
  shortcut?: string;
}

export const DropdownMenuItem = React.forwardRef<HTMLDivElement, DropdownMenuItemProps>(
  ({ disabled, shortcut, children, className, onClick, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="menuitem"
        tabIndex={-1}
        aria-disabled={disabled || undefined}
        data-disabled={disabled || undefined}
        // A disabled item used to still fire its onClick.
        onClick={disabled ? undefined : onClick}
        data-slot="item" className={dropdownMenuItemStyles(className)}
        {...props}
      >
        {children}
        {shortcut && <span data-slot="shortcut" className={dropdownMenuShortcutStyles()}>{shortcut}</span>}
      </div>
    );
  }
);
DropdownMenuItem.displayName = 'DropdownMenuItem';

export interface DropdownMenuSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DropdownMenuSeparator = React.forwardRef<HTMLDivElement, DropdownMenuSeparatorProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} role="separator" data-slot="separator" className={dropdownMenuSeparatorStyles(className)} {...props} />;
  }
);
DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';

export interface DropdownMenuLabelProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DropdownMenuLabel = React.forwardRef<HTMLDivElement, DropdownMenuLabelProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} data-slot="label" className={dropdownMenuLabelStyles(className)} {...props} />;
  }
);
DropdownMenuLabel.displayName = 'DropdownMenuLabel';
