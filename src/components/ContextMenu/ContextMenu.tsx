"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  contextMenuContentStyles,
  contextMenuItemStyles,
  contextMenuSeparatorStyles,
  contextMenuLabelStyles,
  contextMenuGroupStyles,
} from './ContextMenu.styles';
import { cn } from '../../utils/cn';
import { useMenuKeyboard } from '../../utils/useMenuKeyboard';

export interface ContextMenuProps {
  children: React.ReactNode;
}

interface ContextMenuContextValue {
  open: boolean;
  position: { x: number; y: number };
  onOpenChange: (open: boolean, position?: { x: number; y: number }) => void;
}

const ContextMenuContext = React.createContext<ContextMenuContextValue | null>(null);

function useContextMenu() {
  const context = React.useContext(ContextMenuContext);
  if (!context) {
    throw new Error('ContextMenu parts must be used within ContextMenu');
  }
  return context;
}

export function ContextMenu({ children }: ContextMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleOpenChange = React.useCallback(
    (value: boolean, pos?: { x: number; y: number }) => {
      setOpen(value);
      if (pos) setPosition(pos);
    },
    []
  );

  return (
    <ContextMenuContext.Provider value={{ open, position, onOpenChange: handleOpenChange }}>
      {children}
    </ContextMenuContext.Provider>
  );
}

export interface ContextMenuTriggerProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ContextMenuTrigger = React.forwardRef<HTMLDivElement, ContextMenuTriggerProps>(
  ({ onContextMenu, ...props }, ref) => {
    const { onOpenChange } = useContextMenu();

    return (
      <div
        ref={ref}
        onContextMenu={(e) => {
          e.preventDefault();
          onOpenChange(true, { x: e.clientX, y: e.clientY });
          onContextMenu?.(e);
        }}
        {...props}
      />
    );
  }
);
ContextMenuTrigger.displayName = 'ContextMenuTrigger';

export interface ContextMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ContextMenuContent = React.forwardRef<HTMLDivElement, ContextMenuContentProps>(
  ({ children, className, ...props }, ref) => {
    const { open, position, onOpenChange } = useContextMenu();
    const contentRef = React.useRef<HTMLDivElement>(null);
    const { onKeyDown } = useMenuKeyboard({
      open,
      containerRef: contentRef,
      onClose: () => onOpenChange(false),
    });

    React.useImperativeHandle(ref, () => contentRef.current!);

    React.useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
          onOpenChange(false);
        }
      }
      function handleKeyDown(e: KeyboardEvent) {
        if (e.key === 'Escape') {
          onOpenChange(false);
        }
      }
      if (open) {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [open, onOpenChange]);

    if (!open) return null;

    return createPortal(
      <div
        ref={contentRef}
        role="menu"
        tabIndex={-1}
        onKeyDown={onKeyDown}
        style={{ position: 'fixed', left: position.x, top: position.y }}
        data-slot="content" className={contextMenuContentStyles(className)}
        {...props}
      >
        {children}
      </div>,
      document.body
    );
  }
);
ContextMenuContent.displayName = 'ContextMenuContent';

export interface ContextMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
  inset?: boolean;
}

export const ContextMenuItem = React.forwardRef<HTMLDivElement, ContextMenuItemProps>(
  ({ disabled, inset, className, onClick, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="menuitem"
        tabIndex={-1}
        aria-disabled={disabled || undefined}
        data-disabled={disabled || undefined}
        // A disabled item used to fire its onClick like any other.
        onClick={disabled ? undefined : onClick}
        className={cn(
          contextMenuItemStyles(className),
          inset && 'pl-8'
        )}
        {...props}
      />
    );
  }
);
ContextMenuItem.displayName = 'ContextMenuItem';

export interface ContextMenuSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ContextMenuSeparator = React.forwardRef<HTMLDivElement, ContextMenuSeparatorProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} role="separator" data-slot="separator" className={contextMenuSeparatorStyles(className)} {...props} />;
  }
);
ContextMenuSeparator.displayName = 'ContextMenuSeparator';

export interface ContextMenuLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
}

export const ContextMenuLabel = React.forwardRef<HTMLDivElement, ContextMenuLabelProps>(
  ({ inset, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="label" className={cn(contextMenuLabelStyles(className), inset && 'pl-8')}
        {...props}
      />
    );
  }
);
ContextMenuLabel.displayName = 'ContextMenuLabel';

export interface ContextMenuGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ContextMenuGroup = React.forwardRef<HTMLDivElement, ContextMenuGroupProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} role="group" data-slot="group" className={cn(contextMenuGroupStyles(className))} {...props} />;
  }
);
ContextMenuGroup.displayName = 'ContextMenuGroup';
