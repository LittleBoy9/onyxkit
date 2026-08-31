'use client';
import * as React from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { useAnchoredPosition } from '../../utils/useAnchoredPosition';
import {
  columnMenuTriggerBase,
  columnMenuBase,
  columnMenuItemBase,
  columnMenuFooterBase,
  columnMenuActionBase,
  columnMenuCheckBase,
} from './DataTable.styles';

export interface ColumnMenuColumn {
  key: string;
  label: string;
  /** Cannot be hidden — the row would lose its identifying column. */
  locked?: boolean;
}

export interface ColumnMenuProps {
  columns: ColumnMenuColumn[];
  hiddenKeys: string[];
  onToggle: (key: string) => void;
  label?: string;
  classNames?: { trigger?: string; menu?: string; item?: string };
}

const CheckIcon = () => (
  <svg viewBox="0 0 15 15" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
    <path
      d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305Z"
      fill="currentColor"
    />
  </svg>
);

/**
 * Column visibility menu.
 *
 * Replaces a native <details>, which drew an OS disclosure marker, carried no
 * menu semantics or keyboard handling, and — being absolutely positioned inside
 * the table's `overflow-hidden` root — was clipped away whenever the table was
 * shorter than the menu. It is portalled and viewport-positioned now, so the
 * table's own box cannot cut it off.
 */
export function ColumnMenu({
  columns,
  hiddenKeys,
  onToggle,
  label = 'Columns',
  classNames,
}: ColumnMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const [width, setWidth] = React.useState<number>();

  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const menuId = React.useId();

  const position = useAnchoredPosition(triggerRef, menuRef, open, {
    side: 'bottom',
    align: 'end',
    offset: 6,
  });

  const selectable = React.useMemo(
    () => columns.map((c, i) => (c.locked ? -1 : i)).filter((i) => i >= 0),
    [columns]
  );

  const visibleCount = columns.filter((c) => !hiddenKeys.includes(c.key)).length;

  React.useLayoutEffect(() => {
    if (open) setWidth(triggerRef.current?.offsetWidth);
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  React.useEffect(() => {
    if (!open || activeIndex < 0) return;
    menuRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView?.({ block: 'nearest' });
  }, [open, activeIndex]);

  const move = (dir: 1 | -1) => {
    if (!selectable.length) return;
    const pos = selectable.indexOf(activeIndex);
    setActiveIndex(
      pos === -1
        ? selectable[dir === 1 ? 0 : selectable.length - 1]
        : selectable[(pos + dir + selectable.length) % selectable.length]
    );
  };

  const openMenu = () => {
    setActiveIndex(selectable[0] ?? -1);
    setOpen(true);
  };

  const onTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open) move(1);
      else openMenu();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) openMenu();
      else move(-1);
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        return move(1);
      case 'ArrowUp':
        e.preventDefault();
        return move(-1);
      case 'Home':
        e.preventDefault();
        return setActiveIndex(selectable[0] ?? -1);
      case 'End':
        e.preventDefault();
        return setActiveIndex(selectable[selectable.length - 1] ?? -1);
      case 'Enter':
      case ' ': {
        e.preventDefault();
        const col = columns[activeIndex];
        // A menu stays open while you toggle several columns.
        if (col && !col.locked) onToggle(col.key);
        return;
      }
      case 'Tab':
        return setOpen(false);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-slot="columnsTrigger"
        data-state={open ? 'open' : 'closed'}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onTriggerKeyDown}
        className={cn(columnMenuTriggerBase, classNames?.trigger)}
      >
        {label}
        <span className="text-onyx-text-muted tabular-nums">
          {visibleCount}/{columns.length}
        </span>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            tabIndex={-1}
            aria-label={label}
            aria-activedescendant={activeIndex >= 0 ? `${menuId}-opt-${activeIndex}` : undefined}
            onKeyDown={onMenuKeyDown}
            style={{
              top: position?.top ?? -9999,
              left: position?.left ?? -9999,
              minWidth: Math.max(width ?? 0, 180),
              visibility: position ? 'visible' : 'hidden',
            }}
            className={cn(columnMenuBase, classNames?.menu)}
          >
            {columns.map((c, i) => {
              const visible = !hiddenKeys.includes(c.key);
              return (
                <div
                  key={c.key}
                  id={`${menuId}-opt-${i}`}
                  role="menuitemcheckbox"
                  aria-checked={visible}
                  aria-disabled={c.locked || undefined}
                  data-index={i}
                  data-active={i === activeIndex}
                  onPointerEnter={() => !c.locked && setActiveIndex(i)}
                  onClick={() => !c.locked && onToggle(c.key)}
                  className={cn(columnMenuItemBase, classNames?.item)}
                >
                  <span
                    aria-hidden="true"
                    data-checked={visible}
                    className={columnMenuCheckBase}
                  >
                    {visible && <CheckIcon />}
                  </span>
                  <span className="truncate">{c.label}</span>
                </div>
              );
            })}

            <div className={columnMenuFooterBase}>
              <button
                type="button"
                className={columnMenuActionBase}
                // Locked columns are already shown, so this only reveals the rest.
                onClick={() => columns.forEach((c) => hiddenKeys.includes(c.key) && onToggle(c.key))}
              >
                Show all
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
