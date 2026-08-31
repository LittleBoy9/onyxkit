import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { SearchInput } from './SearchInput';

describe('SearchInput', () => {
  it('renders an input', () => {
    render(<SearchInput placeholder="Search…" />);
    expect(screen.getByPlaceholderText('Search…')).toBeInTheDocument();
  });

  it('reports typing', () => {
    const onChange = vi.fn();
    render(<SearchInput value="" onChange={onChange} />);
    fireEvent.change(screen.getByDisplayValue(''), { target: { value: 'onyx' } });
    expect(onChange).toHaveBeenCalled();
  });

  // The clear button only makes sense once there is something to clear.
  it('shows the clear button only when there is a value and a handler', () => {
    const onClear = vi.fn();
    const { rerender } = render(<SearchInput value="" onClear={onClear} />);
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();

    rerender(<SearchInput value="abc" onClear={onClear} />);
    expect(screen.getByRole('button', { name: 'Clear search' })).toBeInTheDocument();

    rerender(<SearchInput value="abc" />);
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
  });

  it('calls onClear', () => {
    const onClear = vi.fn();
    render(<SearchInput value="abc" onClear={onClear} />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('shows a spinner instead of the clear button while loading', () => {
    const onClear = vi.fn();
    const { container } = render(<SearchInput value="abc" loading onClear={onClear} />);
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('can be disabled', () => {
    render(<SearchInput value="x" disabled />);
    expect(screen.getByDisplayValue('x')).toBeDisabled();
  });

  it('forwards its ref and merges className and slots', () => {
    const ref = React.createRef<HTMLInputElement>();
    const { container } = render(
      <SearchInput ref={ref} value="" className="custom-x" classNames={{ base: 'custom-base' }} />
    );
    expect(ref.current?.tagName).toBe('INPUT');
    expect(ref.current).toHaveClass('custom-x');
    expect(container.querySelector('[data-slot="base"]')).toHaveClass('custom-base');
  });

  /* ── suggestions ── */

  const SUGGESTIONS = ['Carousel', 'Card', 'Calendar', 'Combobox'];

  const options = () => screen.queryAllByRole('option');
  const type = (text: string) =>
    fireEvent.change(screen.getByRole('combobox'), { target: { value: text } });

  it('stays a plain input when no suggestions are given', () => {
    render(<SearchInput placeholder="Search" />);
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens a listbox of matches once typing starts', () => {
    render(<SearchInput suggestions={SUGGESTIONS} />);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    type('car');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    // 'Card' outranks 'Carousel' (shorter prefix hit); 'Calendar' is a fuzzy hit
    expect(options().map((o) => o.textContent)).toEqual(['Card', 'Carousel', 'Calendar']);
  });

  it('matches a subsequence in the default fuzzy mode', () => {
    render(<SearchInput suggestions={SUGGESTIONS} />);
    type('crsl');
    expect(options().map((o) => o.textContent)).toEqual(['Carousel']);
  });

  it('narrows to a full match in exact mode', () => {
    render(<SearchInput suggestions={SUGGESTIONS} matchMode="exact" />);
    type('car');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    type('card');
    expect(options().map((o) => o.textContent)).toEqual(['Card']);
  });

  it('caps the list at maxSuggestions', () => {
    render(<SearchInput suggestions={SUGGESTIONS} maxSuggestions={2} />);
    type('c');
    expect(options()).toHaveLength(2);
  });

  it('emphasises the matched characters', () => {
    const { container } = render(<SearchInput suggestions={['Carousel']} />);
    type('car');
    const marks = container.querySelectorAll('[data-slot="highlight"]');
    expect(marks).toHaveLength(1);
    expect(marks[0]).toHaveTextContent('Car');
  });

  it('picks a suggestion with the arrow keys and Enter', () => {
    const onSuggestionSelect = vi.fn();
    render(<SearchInput suggestions={SUGGESTIONS} onSuggestionSelect={onSuggestionSelect} />);
    const input = screen.getByRole('combobox');
    type('car');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(options()[0]).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(options()[1]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSuggestionSelect).toHaveBeenCalledWith({ value: 'Carousel' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(input).toHaveValue('Carousel');
  });

  it('wraps the active option at both ends', () => {
    render(<SearchInput suggestions={SUGGESTIONS} />);
    const input = screen.getByRole('combobox');
    type('car'); // Card, Carousel, Calendar

    // Up with nothing selected jumps to the bottom of the list
    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(options()[2]).toHaveAttribute('aria-selected', 'true');

    // and Down from the bottom comes back round to the top
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(options()[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('selects on pointer down', () => {
    const onSuggestionSelect = vi.fn();
    render(<SearchInput suggestions={SUGGESTIONS} onSuggestionSelect={onSuggestionSelect} />);
    type('car');
    fireEvent.pointerDown(options()[0]);
    expect(onSuggestionSelect).toHaveBeenCalledWith({ value: 'Card' });
  });

  it('closes on Escape without clearing the query', () => {
    render(<SearchInput suggestions={SUGGESTIONS} />);
    const input = screen.getByRole('combobox');
    type('car');
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(input).toHaveValue('car');
  });

  it('leaves Enter alone when nothing is highlighted, so forms still submit', () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <SearchInput suggestions={SUGGESTIONS} />
      </form>
    );
    type('car');
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('shows the empty message only when one is given', () => {
    const { rerender } = render(<SearchInput suggestions={SUGGESTIONS} />);
    type('zzzz');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    rerender(<SearchInput suggestions={SUGGESTIONS} emptyMessage="No results" />);
    type('zzzz');
    expect(screen.getByText('No results')).toBeInTheDocument();
  });

  it('marks the combobox open only while the list is showing', () => {
    render(<SearchInput suggestions={SUGGESTIONS} />);
    const input = screen.getByRole('combobox');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    type('car');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(input).toHaveAttribute('aria-controls', screen.getByRole('listbox').id);
  });

  it('renders a description line', () => {
    render(
      <SearchInput suggestions={[{ value: 'Card', description: 'A surface container' }]} />
    );
    type('card');
    expect(screen.getByText('A surface container')).toBeInTheDocument();
  });

  it('will not select a disabled suggestion', () => {
    const onSuggestionSelect = vi.fn();
    render(
      <SearchInput
        suggestions={[{ value: 'Card', disabled: true }]}
        onSuggestionSelect={onSuggestionSelect}
      />
    );
    type('card');
    fireEvent.pointerDown(options()[0]);
    expect(onSuggestionSelect).not.toHaveBeenCalled();
  });

  it('leaves the value to the consumer when controlled', () => {
    const onSuggestionSelect = vi.fn();
    render(
      <SearchInput
        suggestions={SUGGESTIONS}
        value="car"
        onChange={() => {}}
        onSuggestionSelect={onSuggestionSelect}
      />
    );
    // the list starts closed, so the first Down only opens it
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
    expect(onSuggestionSelect).toHaveBeenCalledWith({ value: 'Card' });
    expect(screen.getByRole('combobox')).toHaveValue('car'); // unchanged
  });

  it('opens on focus when asked', () => {
    render(<SearchInput suggestions={SUGGESTIONS} openOnFocus />);
    fireEvent.focus(screen.getByRole('combobox'));
    expect(options()).toHaveLength(4);
  });
});
