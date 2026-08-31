import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Command, CommandList, CommandGroup, CommandItem, CommandEmpty } from './Command';

const setup = (props: Record<string, unknown> = {}, handlers: Record<string, () => void> = {}) => {
  const onClose = vi.fn();
  const utils = render(
    <Command open onClose={onClose} {...props}>
      <CommandList>
        <CommandEmpty>No results</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem onSelect={handlers.newFile}>New file</CommandItem>
          <CommandItem onSelect={handlers.openFile}>Open file</CommandItem>
        </CommandGroup>
        <CommandGroup heading="Settings">
          <CommandItem onSelect={handlers.theme}>Toggle theme</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
  return { ...utils, onClose };
};

const input = () => screen.getByRole('textbox');
const items = () => screen.getAllByRole('option');
const selected = () => document.querySelector('[data-selected="true"]');

describe('Command', () => {
  it('renders nothing while closed', () => {
    const { container } = render(
      <Command open={false} onClose={vi.fn()}>
        <CommandList><CommandItem>Hidden</CommandItem></CommandList>
      </Command>
    );
    expect(container.querySelector('[data-slot="item"]')).not.toBeInTheDocument();
  });

  it('renders its items and group headings when open', () => {
    setup();
    expect(items()).toHaveLength(3);
    expect(screen.getByText('Actions')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('filters as you type', () => {
    setup();
    fireEvent.change(input(), { target: { value: 'file' } });
    expect(items()).toHaveLength(2);
    expect(screen.queryByText('Toggle theme')).not.toBeInTheDocument();
  });

  it('filters case-insensitively', () => {
    setup();
    fireEvent.change(input(), { target: { value: 'THEME' } });
    expect(items()).toHaveLength(1);
  });

  it('shows the empty state when nothing matches', () => {
    setup();
    fireEvent.change(input(), { target: { value: 'zzzz' } });
    expect(screen.getByText('No results')).toBeInTheDocument();
  });

  it('runs an item on click', () => {
    const newFile = vi.fn();
    setup({}, { newFile });
    fireEvent.click(screen.getByText('New file'));
    expect(newFile).toHaveBeenCalledTimes(1);
  });

  /* ── keyboard ── */

  // The first item is selected on open, so Enter always has a target.
  it('selects the first item on open', () => {
    setup();
    expect(selected()).toHaveTextContent('New file');
  });

  it('moves the selection with the arrow keys', () => {
    setup();
    fireEvent.keyDown(document, { key: 'ArrowDown' });
    expect(selected()).toHaveTextContent('Open file');
    fireEvent.keyDown(document, { key: 'ArrowUp' });
    expect(selected()).toHaveTextContent('New file');
  });

  it('wraps around the ends', () => {
    setup();
    fireEvent.keyDown(document, { key: 'ArrowUp' });
    expect(selected()).toHaveTextContent('Toggle theme');
  });

  it('runs the selected item on Enter', () => {
    const newFile = vi.fn();
    setup({}, { newFile });
    fireEvent.keyDown(document, { key: 'Enter' });
    expect(newFile).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape', () => {
    const { onClose } = setup();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('selects on hover', () => {
    setup();
    fireEvent.mouseEnter(screen.getByText('Toggle theme'));
    expect(selected()).toHaveTextContent('Toggle theme');
  });

  /*
   * Selection lives on the DOM rather than an index, so filtering cannot leave
   * the highlight pointing at an item that is no longer rendered.
   */
  it('does not navigate to filtered-out items', () => {
    setup();
    fireEvent.change(input(), { target: { value: 'theme' } });
    fireEvent.keyDown(document, { key: 'ArrowDown' });
    fireEvent.keyDown(document, { key: 'ArrowDown' });
    // only one item survives the filter, so it stays put rather than moving
    // onto something that is no longer rendered
    expect(selected()).toHaveTextContent('Toggle theme');
  });

  it('portals out of its parent', () => {
    const { container } = setup();
    expect(container.querySelector('[data-slot="item"]')).not.toBeInTheDocument();
    expect(items().length).toBe(3);
  });

  /* ── modal + listbox contract ── */

  it('is a labelled modal dialog', () => {
    setup();
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName('Command palette');
  });

  it('owns its options with a listbox', () => {
    setup();
    const listbox = screen.getByRole('listbox');
    expect(listbox).toBeInTheDocument();
    // every option must be owned by the listbox, or the role is ignored
    for (const option of screen.getAllByRole('option')) {
      expect(listbox).toContainElement(option);
    }
  });

  it('mirrors the active option onto aria-selected', () => {
    setup();
    const options = screen.getAllByRole('option');
    expect(options[0]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(document, { key: 'ArrowDown' });
    expect(screen.getAllByRole('option')[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'false');
  });

  it('keeps focus inside the palette', () => {
    setup();
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog.contains(document.activeElement)).toBe(true);
  });
});
