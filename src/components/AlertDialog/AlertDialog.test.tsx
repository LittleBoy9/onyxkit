import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader,
  AlertDialogTitle, AlertDialogDescription, AlertDialogFooter,
} from './AlertDialog';

function Harness({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <>
      <button>outside</button>
      <AlertDialog open={open} onOpenChange={onOpenChange}>
        <AlertDialogTrigger>Delete</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <button onClick={() => onOpenChange(false)}>Cancel</button>
            <button>Confirm</button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

const dialog = () => screen.getByRole('alertdialog');

describe('AlertDialog', () => {
  it('renders nothing while closed', () => {
    render(<Harness open={false} onOpenChange={vi.fn()} />);
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('renders its content when open', () => {
    render(<Harness open onOpenChange={vi.fn()} />);
    expect(dialog()).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
    expect(screen.getByText('This cannot be undone.')).toBeInTheDocument();
  });

  it('closes on Escape', () => {
    const onOpenChange = vi.fn();
    render(<Harness open onOpenChange={onOpenChange} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('closes when the overlay is clicked', () => {
    const onOpenChange = vi.fn();
    const { container } = render(<Harness open onOpenChange={onOpenChange} />);
    fireEvent.click(container.ownerDocument.querySelector('[data-slot="overlay"]')!);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('does not close when the panel itself is clicked', () => {
    const onOpenChange = vi.fn();
    render(<Harness open onOpenChange={onOpenChange} />);
    fireEvent.click(dialog());
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('locks body scroll while open', () => {
    const { unmount } = render(<Harness open onOpenChange={vi.fn()} />);
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('');
  });

  /*
   * It declared aria-modal="true" while doing nothing to enforce it: focus
   * stayed on the page behind, and Tab walked straight out of the dialog.
   */
  it('moves focus into the dialog when it opens', () => {
    render(<Harness open onOpenChange={vi.fn()} />);
    expect(dialog().contains(document.activeElement)).toBe(true);
  });

  it('keeps Tab inside the dialog', () => {
    render(<Harness open onOpenChange={vi.fn()} />);
    const confirm = screen.getByRole('button', { name: 'Confirm' });
    confirm.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(dialog().contains(document.activeElement)).toBe(true);
  });

  it('wraps backwards from the first element', () => {
    render(<Harness open onOpenChange={vi.fn()} />);
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    cancel.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Confirm' }));
  });
});
