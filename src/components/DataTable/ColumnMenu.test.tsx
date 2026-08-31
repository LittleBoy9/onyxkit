import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ColumnMenu } from './ColumnMenu';

const columns = [
  { key: 'name', label: 'Name', locked: true },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
];

const setup = (hidden: string[] = [], onToggle = vi.fn()) => {
  const utils = render(
    <ColumnMenu columns={columns} hiddenKeys={hidden} onToggle={onToggle} />
  );
  return { ...utils, onToggle };
};

const trigger = () => screen.getByRole('button', { name: /columns/i });

describe('ColumnMenu', () => {
  it('shows how many columns are visible', () => {
    setup(['email']);
    expect(trigger()).toHaveTextContent('2/3');
  });

  it('opens a real menu, not a native disclosure', () => {
    const { container } = setup();
    expect(container.querySelector('details')).not.toBeInTheDocument();

    fireEvent.click(trigger());
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getAllByRole('menuitemcheckbox')).toHaveLength(3);
  });

  it('reports each column checked state', () => {
    setup(['email']);
    fireEvent.click(trigger());
    expect(screen.getByRole('menuitemcheckbox', { name: /name/i })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('menuitemcheckbox', { name: /email/i })).toHaveAttribute('aria-checked', 'false');
  });

  it('wires the trigger to the menu', () => {
    setup();
    expect(trigger()).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(trigger()).toHaveAttribute('aria-controls', screen.getByRole('menu').id);
  });

  it('toggles a column on click', () => {
    const { onToggle } = setup();
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: /email/i }));
    expect(onToggle).toHaveBeenCalledWith('email');
  });

  // Toggling several columns in a row should not mean reopening the menu each time.
  it('stays open while toggling', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: /email/i }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('never toggles a locked column', () => {
    const { onToggle } = setup();
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: /name/i }));
    expect(onToggle).not.toHaveBeenCalled();
  });

  it('marks a locked column disabled', () => {
    setup();
    fireEvent.click(trigger());
    expect(screen.getByRole('menuitemcheckbox', { name: /name/i })).toHaveAttribute('aria-disabled', 'true');
  });

  /* ── keyboard ── */

  it('opens with ArrowDown and toggles with Enter', () => {
    const { onToggle } = setup();
    trigger().focus();
    fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Enter' });
    // opens on the first selectable row, which skips the locked one
    expect(onToggle).toHaveBeenCalledWith('email');
  });

  it('skips locked columns when arrowing', () => {
    const { onToggle } = setup();
    fireEvent.click(trigger());
    const menu = screen.getByRole('menu');
    fireEvent.keyDown(menu, { key: 'ArrowDown' }); // email -> role
    fireEvent.keyDown(menu, { key: 'Enter' });
    expect(onToggle).toHaveBeenCalledWith('role');

    fireEvent.keyDown(menu, { key: 'ArrowDown' }); // wraps past locked back to email
    fireEvent.keyDown(menu, { key: 'Enter' });
    expect(onToggle).toHaveBeenLastCalledWith('email');
  });

  it('jumps with Home and End', () => {
    const { onToggle } = setup();
    fireEvent.click(trigger());
    const menu = screen.getByRole('menu');
    fireEvent.keyDown(menu, { key: 'End' });
    fireEvent.keyDown(menu, { key: 'Enter' });
    expect(onToggle).toHaveBeenCalledWith('role');
  });

  it('closes on Escape', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes on an outside pointer', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('reveals every hidden column with Show all', () => {
    const { onToggle } = setup(['email', 'role']);
    fireEvent.click(trigger());
    fireEvent.click(screen.getByRole('button', { name: /show all/i }));

    expect(onToggle).toHaveBeenCalledWith('email');
    expect(onToggle).toHaveBeenCalledWith('role');
    expect(onToggle).toHaveBeenCalledTimes(2); // not the already-visible one
  });
});
