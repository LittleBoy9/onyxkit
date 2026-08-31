import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tour } from './Tour';

const steps = [
  { target: '#one', title: 'First', description: 'Step one body' },
  { target: '#two', title: 'Second', description: 'Step two body' },
  { target: '#three', title: 'Third', description: 'Step three body' },
];

const setup = (props: Record<string, unknown> = {}) => {
  const onClose = vi.fn();
  const onComplete = vi.fn();
  const utils = render(
    <>
      <div id="one">1</div><div id="two">2</div><div id="three">3</div>
      <Tour steps={steps} open onClose={onClose} onComplete={onComplete} {...props} />
    </>
  );
  return { ...utils, onClose, onComplete };
};

const next = () => screen.getByRole('button', { name: /next|finish|done/i });

describe('Tour', () => {
  it('renders nothing while closed', () => {
    const { container } = render(<Tour steps={steps} open={false} onClose={vi.fn()} />);
    expect(container.querySelector('[data-slot="popover"]')).not.toBeInTheDocument();
  });

  it('shows the first step', () => {
    setup();
    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Step one body')).toBeInTheDocument();
  });

  it('walks forward through the steps', () => {
    setup();
    fireEvent.click(next());
    expect(screen.getByText('Second')).toBeInTheDocument();
    fireEvent.click(next());
    expect(screen.getByText('Third')).toBeInTheDocument();
  });

  it('completes and closes at the end', () => {
    const { onClose, onComplete } = setup();
    fireEvent.click(next());
    fireEvent.click(next());
    fireEvent.click(next());
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes from the close button', () => {
    const { onClose } = setup();
    fireEvent.click(screen.getByLabelText('Close tour'));
    expect(onClose).toHaveBeenCalled();
  });

  /*
   * A full-screen overlay that cannot be dismissed with Escape traps the user
   * in it. It had no keyboard handling at all.
   */
  it('closes on Escape', () => {
    const { onClose } = setup();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('walks the steps with the arrow keys', () => {
    setup();
    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(screen.getByText('Second')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(screen.getByText('First')).toBeInTheDocument();
  });

  it('does not go back past the first step', () => {
    setup();
    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(screen.getByText('First')).toBeInTheDocument();
  });

  it('shows the step position', () => {
    setup();
    expect(screen.getByText('1 of 3')).toBeInTheDocument();
  });

  /*
   * The overlay used to paint its own background *and* a backdrop blur while
   * the spotlight added another dim on top, so the highlighted element sat
   * behind both instead of being revealed.
   */
  it('leaves the spotlit target undimmed', () => {
    const { baseElement } = setup();
    const overlay = baseElement.querySelector('[data-slot="overlay"]')!;
    expect(overlay).toHaveAttribute('data-spotlight', 'true');
    expect(overlay.className).not.toMatch(/bg-veil-overlay\b/);
    expect(overlay.className).not.toMatch(/backdrop-blur/);
  });
});
