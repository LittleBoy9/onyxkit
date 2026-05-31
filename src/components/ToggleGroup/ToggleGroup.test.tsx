import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToggleGroup, ToggleGroupItem } from './ToggleGroup';

describe('ToggleGroup', () => {
  it('renders items', () => {
    render(
      <ToggleGroup type="single">
        <ToggleGroupItem value="a" ariaLabel="Option A" />
        <ToggleGroupItem value="b" ariaLabel="Option B" />
      </ToggleGroup>
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Option B' })).toBeInTheDocument();
  });

  it('selects an item in single mode', () => {
    render(
      <ToggleGroup type="single" defaultValue="a">
        <ToggleGroupItem value="a" ariaLabel="Option A" />
        <ToggleGroupItem value="b" ariaLabel="Option B" />
      </ToggleGroup>
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'Option B' })).toHaveAttribute('aria-checked', 'false');
  });

  it('calls onValueChange when selecting', () => {
    const handleChange = vi.fn();
    render(
      <ToggleGroup type="single" onValueChange={handleChange}>
        <ToggleGroupItem value="a" ariaLabel="Option A" />
        <ToggleGroupItem value="b" ariaLabel="Option B" />
      </ToggleGroup>
    );
    fireEvent.click(screen.getByRole('radio', { name: 'Option B' }));
    expect(handleChange).toHaveBeenCalledWith('b');
  });
});
