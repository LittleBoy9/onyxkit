import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel,
} from './DropdownMenu';

const setup = (itemProps: Record<string, unknown> = {}, onSelect = vi.fn()) => {
  const utils = render(
    <DropdownMenu>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem onClick={onSelect}>Edit</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem {...itemProps}>Duplicate</DropdownMenuItem>
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
  return { ...utils, onSelect };
};

const trigger = () => screen.getByRole('button', { name: 'Open' });
const item = (name: string) => screen.getByRole('menuitem', { name });

describe('DropdownMenu', () => {
  it('stays closed until asked', () => {
    setup();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens on click', () => {
    setup();
    fireEvent.click(trigger());
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getAllByRole('menuitem')).toHaveLength(3);
  });

  it('runs an item and reports it', () => {
    const { onSelect } = setup();
    fireEvent.click(trigger());
    fireEvent.click(item('Edit'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  // A disabled item used to fire its onClick like any other.
  it('does not run a disabled item', () => {
    const onClick = vi.fn();
    setup({ disabled: true, onClick });
    fireEvent.click(trigger());
    fireEvent.click(item('Duplicate'));
    expect(onClick).not.toHaveBeenCalled();
    expect(item('Duplicate')).toHaveAttribute('aria-disabled', 'true');
  });

  /* ── keyboard: the menu had none ── */

  it('focuses the first item when opened', () => {
    setup();
    fireEvent.click(trigger());
    expect(document.activeElement).toBe(item('Edit'));
  });

  it('opens from the trigger with ArrowDown', () => {
    setup();
    trigger().focus();
    fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(document.activeElement).toBe(item('Edit'));
  });

  it('moves between items with the arrow keys, wrapping', () => {
    setup();
    fireEvent.click(trigger());
    const menu = screen.getByRole('menu');

    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(item('Duplicate'));

    fireEvent.keyDown(menu, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(item('Edit'));

    fireEvent.keyDown(menu, { key: 'ArrowUp' }); // wraps to the last
    expect(document.activeElement).toBe(item('Delete'));
  });

  it('skips disabled items when arrowing', () => {
    setup({ disabled: true });
    fireEvent.click(trigger());
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(item('Delete'));
  });

  it('jumps with Home and End', () => {
    setup();
    fireEvent.click(trigger());
    const menu = screen.getByRole('menu');
    fireEvent.keyDown(menu, { key: 'End' });
    expect(document.activeElement).toBe(item('Delete'));
    fireEvent.keyDown(menu, { key: 'Home' });
    expect(document.activeElement).toBe(item('Edit'));
  });

  it('activates the focused item with Enter', () => {
    const { onSelect } = setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape and gives focus back to the trigger', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(trigger());
  });

  it('closes on Tab', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Tab' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('keeps items out of the tab order', () => {
    setup();
    fireEvent.click(trigger());
    for (const el of screen.getAllByRole('menuitem')) {
      expect(el).toHaveAttribute('tabindex', '-1');
    }
  });

  it('closes on an outside click', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('honours a controlled open state', () => {
    const onOpenChange = vi.fn();
    render(
      <DropdownMenu open={false} onOpenChange={onOpenChange}>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent><DropdownMenuItem>A</DropdownMenuItem></DropdownMenuContent>
      </DropdownMenu>
    );
    fireEvent.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('renders separators and labels without making them items', () => {
    setup();
    fireEvent.click(trigger());
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByText('Actions')).toBeInTheDocument();
    expect(screen.getAllByRole('menuitem')).toHaveLength(3);
  });
});
