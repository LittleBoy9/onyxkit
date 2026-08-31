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
    fireEvent.change(screen.getByDisplayValue(''), { target: { value: 'veil' } });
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
});
