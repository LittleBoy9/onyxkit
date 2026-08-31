"use client";
import * as React from 'react';
import {
  menubarStyles,
  menubarTriggerStyles,
  menubarContentStyles,
  menubarItemStyles,
  menubarSeparatorStyles,
  menubarLabelStyles,
  menubarSubTriggerStyles,
  menubarSubContentStyles,
} from './Menubar.styles';
import { useMenuKeyboard } from '../../utils/useMenuKeyboard';

export interface MenubarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Menubar({ children, className, ...props }: MenubarProps) {
  return (
    <div role="menubar" data-slot="base" className={menubarStyles(className)} {...props}>
      {children}
    </div>
  );
}

interface MenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
}

const MenuContext = React.createContext<MenuContextValue | null>(null);

function useMenu() {
  const ctx = React.useContext(MenuContext);
  if (!ctx) throw new Error('MenubarMenu parts must be used within MenubarMenu');
  return ctx;
}

export interface MenubarMenuProps {
  children: React.ReactNode;
}

export function MenubarMenu({ children }: MenubarMenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <MenuContext.Provider value={{ open, onOpenChange: setOpen, triggerRef }}>
      <div ref={ref} data-slot="menu" className="relative">
        {children}
      </div>
    </MenuContext.Provider>
  );
}

export interface MenubarTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const MenubarTrigger = React.forwardRef<HTMLButtonElement, MenubarTriggerProps>(
  ({ onClick, onKeyDown, ...props }, ref) => {
    const { open, onOpenChange, triggerRef } = useMenu();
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
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={open}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            onOpenChange(true);
          }
          onKeyDown?.(e);
        }}
        data-state={open ? 'open' : 'closed'}
        data-slot="trigger"
        className={menubarTriggerStyles()}
        onClick={(e) => {
          onOpenChange(!open);
          onClick?.(e);
        }}
        {...props}
      />
    );
  }
);
MenubarTrigger.displayName = 'MenubarTrigger';

export interface MenubarContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ children, ...props }, ref) => {
    const { open, onOpenChange, triggerRef } = useMenu();
    const contentRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => contentRef.current as HTMLDivElement);
    const { onKeyDown } = useMenuKeyboard({
      open,
      containerRef: contentRef,
      onClose: () => onOpenChange(false),
      returnFocusRef: triggerRef,
    });
    if (!open) return null;
    return (
      <div ref={contentRef} role="menu" tabIndex={-1} onKeyDown={onKeyDown} data-slot="content" className={menubarContentStyles('absolute top-full left-0 mt-1')} {...props}>
        {children}
      </div>
    );
  }
);
MenubarContent.displayName = 'MenubarContent';

export interface MenubarItemProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

export const MenubarItem = React.forwardRef<HTMLDivElement, MenubarItemProps>(
  ({ disabled, onClick, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="menuitem"
        tabIndex={-1}
        data-slot="item"
        aria-disabled={disabled || undefined}
        data-disabled={disabled || undefined}
        onClick={disabled ? undefined : onClick}
        className={menubarItemStyles()}
        {...props}
      />
    );
  }
);
MenubarItem.displayName = 'MenubarItem';

export interface MenubarSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

export const MenubarSeparator = React.forwardRef<HTMLDivElement, MenubarSeparatorProps>(
  (props, ref) => <div ref={ref} role="separator" data-slot="separator" className={menubarSeparatorStyles()} {...props} />
);
MenubarSeparator.displayName = 'MenubarSeparator';

export interface MenubarLabelProps extends React.HTMLAttributes<HTMLDivElement> {}

export const MenubarLabel = React.forwardRef<HTMLDivElement, MenubarLabelProps>(
  (props, ref) => <div ref={ref} data-slot="label" className={menubarLabelStyles()} {...props} />
);
MenubarLabel.displayName = 'MenubarLabel';

interface SubMenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SubMenuContext = React.createContext<SubMenuContextValue | null>(null);

function useSubMenu() {
  const ctx = React.useContext(SubMenuContext);
  if (!ctx) throw new Error('MenubarSub parts must be used within MenubarSub');
  return ctx;
}

export interface MenubarSubProps {
  children: React.ReactNode;
}

export function MenubarSub({ children }: MenubarSubProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <SubMenuContext.Provider value={{ open, onOpenChange: setOpen }}>
      <div ref={ref} className="relative">
        {children}
      </div>
    </SubMenuContext.Provider>
  );
}

export interface MenubarSubTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const MenubarSubTrigger = React.forwardRef<HTMLButtonElement, MenubarSubTriggerProps>(
  ({ onClick, children, ...props }, ref) => {
    const { open, onOpenChange } = useSubMenu();
    return (
      <button
        ref={ref}
        type="button"
        data-state={open ? 'open' : 'closed'}
        className={menubarSubTriggerStyles()}
        onClick={(e) => {
          onOpenChange(!open);
          onClick?.(e);
        }}
        {...props}
      >
        {children}
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3 ml-auto">
          <path d="M6.1584 3.13514C5.95694 3.32401 5.94668 3.64042 6.13557 3.84188L9.56501 7.49991L6.13557 11.1579C5.94668 11.3594 5.95694 11.6758 6.1584 11.8647C6.35986 12.0535 6.67627 12.0433 6.86514 11.8418L10.6151 7.84188C10.7953 7.64955 10.7953 7.35027 10.6151 7.15794L6.86514 3.15794C6.67627 2.95648 6.35986 2.94622 6.1584 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    );
  }
);
MenubarSubTrigger.displayName = 'MenubarSubTrigger';

export interface MenubarSubContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const MenubarSubContent = React.forwardRef<HTMLDivElement, MenubarSubContentProps>(
  ({ children, ...props }, ref) => {
    const { open } = useSubMenu();
    if (!open) return null;
    return (
      <div ref={ref} role="menu" className={menubarSubContentStyles('absolute top-0 left-full ml-1')} {...props}>
        {children}
      </div>
    );
  }
);
MenubarSubContent.displayName = 'MenubarSubContent';
