import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent,
  MenubarItem, MenubarSeparator,
} from './Menubar';

const setup = (itemProps: Record<string, unknown> = {}, onSelect = vi.fn()) => {
  const utils = render(
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={onSelect}>New</MenubarItem>
          <MenubarSeparator />
          <MenubarItem {...itemProps}>Open</MenubarItem>
          <MenubarItem>Save</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
  return { ...utils, onSelect };
};

const trigger = (name: string) => screen.getByRole('menuitem', { name });
const item = (name: string) => screen.getByRole('menuitem', { name });

describe('Menubar', () => {
  it('renders a menubar of triggers', () => {
    setup();
    expect(screen.getByRole('menubar')).toBeInTheDocument();
    expect(trigger('File')).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger('File')).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens a menu on click', () => {
    setup();
    fireEvent.click(trigger('File'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(trigger('File')).toHaveAttribute('aria-expanded', 'true');
  });

  it('runs an item', () => {
    const { onSelect } = setup();
    fireEvent.click(trigger('File'));
    fireEvent.click(item('New'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('does not run a disabled item', () => {
    const onClick = vi.fn();
    setup({ disabled: true, onClick });
    fireEvent.click(trigger('File'));
    fireEvent.click(item('Open'));
    expect(onClick).not.toHaveBeenCalled();
  });

  /* ── keyboard: it had none ── */

  it('opens with ArrowDown and lands on the first item', () => {
    setup();
    trigger('File').focus();
    fireEvent.keyDown(trigger('File'), { key: 'ArrowDown' });
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(document.activeElement).toBe(item('New'));
  });

  it('moves within the open menu, wrapping', () => {
    setup();
    fireEvent.click(trigger('File'));
    const menu = screen.getByRole('menu');
    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(item('Open'));
    fireEvent.keyDown(menu, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(item('New'));
  });

  it('activates with Enter', () => {
    const { onSelect } = setup();
    fireEvent.click(trigger('File'));
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape and gives focus back to its trigger', () => {
    setup();
    fireEvent.click(trigger('File'));
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(trigger('File'));
  });

  it('closes on an outside click', () => {
    setup();
    fireEvent.click(trigger('File'));
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('opens each menu independently', () => {
    setup();
    fireEvent.click(trigger('Edit'));
    expect(screen.getByRole('menuitem', { name: 'Undo' })).toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: 'New' })).not.toBeInTheDocument();
  });
});
