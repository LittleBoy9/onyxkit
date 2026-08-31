import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { Lightbox } from './Lightbox';

const images = ['/a.jpg', '/b.jpg', '/c.jpg'];

const setup = (props: Record<string, unknown> = {}) => {
  const onClose = vi.fn();
  const utils = render(<Lightbox images={images} open onClose={onClose} {...props} />);
  return { ...utils, onClose };
};

const shown = () => document.querySelector('img[src]') as HTMLImageElement;

describe('Lightbox', () => {
  it('renders nothing while closed', () => {
    const { container } = render(<Lightbox images={images} open={false} onClose={vi.fn()} />);
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });

  it('shows the first image by default', () => {
    setup();
    expect(shown()).toHaveAttribute('src', '/a.jpg');
  });

  it('opens at the given index', () => {
    setup({ currentIndex: 1, onIndexChange: vi.fn() });
    expect(shown()).toHaveAttribute('src', '/b.jpg');
  });

  it('moves with the arrow keys', () => {
    const onIndexChange = vi.fn();
    setup({ currentIndex: 0, onIndexChange });
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it('wraps backwards from the first image', () => {
    const onIndexChange = vi.fn();
    setup({ currentIndex: 0, onIndexChange });
    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(onIndexChange).toHaveBeenCalledWith(images.length - 1);
  });

  it('closes on Escape', () => {
    const { onClose } = setup();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('navigates uncontrolled on its own', () => {
    setup();
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(shown()).toHaveAttribute('src', '/b.jpg');
  });

  // Mixed aspect ratios have to be contained, not cropped or overflowing.
  it('contains the image rather than cropping it', () => {
    setup();
    expect(shown().className).toMatch(/object-contain/);
    expect(shown().className).toMatch(/max-h-|max-w-/);
  });

  it('handles a single image without wrapping oddly', () => {
    const onIndexChange = vi.fn();
    render(<Lightbox images={['/only.jpg']} open currentIndex={0} onIndexChange={onIndexChange} onClose={vi.fn()} />);
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });

  it('stops listening once closed', () => {
    const onClose = vi.fn();
    const { rerender } = render(<Lightbox images={images} open onClose={onClose} />);
    rerender(<Lightbox images={images} open={false} onClose={onClose} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  /* ── modal contract ── */

  it('is a labelled modal dialog', () => {
    setup();
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName('Image viewer');
  });

  it('moves focus into the dialog and hands it back on close', () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    const { unmount } = render(
      <Lightbox images={images} open onClose={vi.fn()} />
    );
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog.contains(document.activeElement)).toBe(true);

    unmount();
    expect(document.activeElement).toBe(trigger);
    trigger.remove();
  });
});
