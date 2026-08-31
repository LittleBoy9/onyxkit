import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Switch } from './Switch';

describe('Switch', () => {
  it('renders as a switch', () => {
    render(<Switch />);
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(<Switch label="Enable feature" />);
    expect(screen.getByLabelText('Enable feature')).toBeInTheDocument();
  });

  it('calls onCheckedChange when toggled', () => {
    const handleChange = vi.fn();
    render(<Switch onCheckedChange={handleChange} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('toggles when the visible track is clicked', () => {
    // Regression: the real input is visually hidden and the track used to be an
    // aria-hidden <span>, so a pointer click on the switch did nothing. The old
    // tests passed only because they clicked the hidden input directly.
    const handleChange = vi.fn();
    const { container } = render(<Switch onCheckedChange={handleChange} />);
    const track = container.querySelector('[data-slot="track"]')!;
    fireEvent.click(track);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('binds the track to the input so clicks are forwarded', () => {
    const { container } = render(<Switch />);
    const input = screen.getByRole('switch');
    const track = container.querySelector('[data-slot="track"]')!;
    expect(track.tagName).toBe('LABEL');
    expect(track).toHaveAttribute('for', input.id);
  });

  it('is toggleable without a text label', () => {
    const handleChange = vi.fn();
    const { container } = render(<Switch onCheckedChange={handleChange} />);
    fireEvent.click(container.querySelector('[data-slot="track"]')!);
    expect(handleChange).toHaveBeenCalled();
  });

  it('drives focus and disabled styling from the input via peer-*', () => {
    // The track is not focusable or disableable, so `focus-visible:`/`disabled:`
    // on it would never fire.
    const { container } = render(<Switch disabled />);
    const track = container.querySelector('[data-slot="track"]')!;
    expect(track.className).toContain('peer-focus-visible:ring-[1.5px]');
    expect(track.className).toContain('peer-disabled:opacity-40');
    expect(screen.getByRole('switch')).toBeDisabled();
  });

  it('reflects state on the track for styling hooks', () => {
    const { container } = render(<Switch defaultChecked />);
    expect(container.querySelector('[data-slot="track"]')).toHaveAttribute('data-state', 'checked');
  });

  it('supports controlled state', () => {
    const { rerender } = render(<Switch checked={false} readOnly />);
    expect(screen.getByRole('switch')).not.toBeChecked();

    rerender(<Switch checked={true} readOnly />);
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<Switch ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
