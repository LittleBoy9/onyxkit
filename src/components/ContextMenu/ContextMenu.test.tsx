import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent,
  ContextMenuItem, ContextMenuSeparator, ContextMenuLabel,
} from './ContextMenu';

const setup = (itemProps: Record<string, unknown> = {}, onSelect = vi.fn()) => {
  const utils = render(
    <ContextMenu>
      <ContextMenuTrigger>Right-click me</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Actions</ContextMenuLabel>
        <ContextMenuItem onClick={onSelect}>Copy</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem {...itemProps}>Paste</ContextMenuItem>
        <ContextMenuItem>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
  return { ...utils, onSelect };
};

const openMenu = () =>
  fireEvent.contextMenu(screen.getByText('Right-click me'), { clientX: 40, clientY: 60 });
const item = (name: string) => screen.getByRole('menuitem', { name });

describe('ContextMenu', () => {
  it('stays closed until the trigger is right-clicked', () => {
    setup();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    openMenu();
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('opens at the pointer', () => {
    setup();
    openMenu();
    const menu = screen.getByRole('menu');
    expect(menu.style.left).toBe('40px');
    expect(menu.style.top).toBe('60px');
  });

  it('runs an item', () => {
    const { onSelect } = setup();
    openMenu();
    fireEvent.click(item('Copy'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('does not run a disabled item', () => {
    const onClick = vi.fn();
    setup({ disabled: true, onClick });
    openMenu();
    fireEvent.click(item('Paste'));
    expect(onClick).not.toHaveBeenCalled();
    expect(item('Paste')).toHaveAttribute('aria-disabled', 'true');
  });

  /* ── keyboard: it had none ── */

  it('focuses the first item on open', () => {
    setup();
    openMenu();
    expect(document.activeElement).toBe(item('Copy'));
  });

  it('moves with the arrow keys, wrapping', () => {
    setup();
    openMenu();
    const menu = screen.getByRole('menu');
    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(item('Paste'));
    fireEvent.keyDown(menu, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(item('Copy'));
    fireEvent.keyDown(menu, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(item('Delete'));
  });

  it('skips disabled items', () => {
    setup({ disabled: true });
    openMenu();
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(item('Delete'));
  });

  it('activates with Enter', () => {
    const { onSelect } = setup();
    openMenu();
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape', () => {
    setup();
    openMenu();
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes on an outside click', () => {
    setup();
    openMenu();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('keeps items out of the tab order', () => {
    setup();
    openMenu();
    for (const el of screen.getAllByRole('menuitem')) {
      expect(el).toHaveAttribute('tabindex', '-1');
    }
  });
});
