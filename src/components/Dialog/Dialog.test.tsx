import { describe, it, expect, vi } from 'vitest';
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { render, screen, fireEvent, waitForElementToBeRemoved } from '@testing-library/react';
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './Dialog';

describe('Dialog', () => {
  it('renders when open', () => {
    render(
      <Dialog open={true} onClose={vi.fn()}>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Description</DialogDescription>
        </DialogHeader>
        <DialogFooter>Footer</DialogFooter>
      </Dialog>
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(
      <Dialog open={false} onClose={vi.fn()}>
        <DialogTitle>Title</DialogTitle>
      </Dialog>
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('calls onClose when overlay clicked', () => {
    const handleClose = vi.fn();
    render(
      <Dialog open={true} onClose={handleClose}>
        <DialogTitle>Title</DialogTitle>
      </Dialog>
    );
    const overlay = document.querySelector('[aria-hidden="true"]');
    if (overlay) fireEvent.click(overlay);
    expect(handleClose).toHaveBeenCalled();
  });
});

function ToggleHarness({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        {children ?? (
          <>
            <button>First</button>
            <button>Last</button>
          </>
        )}
      </Dialog>
    </>
  );
}

describe('Dialog portal container', () => {
  it('portals to document.body by default', () => {
    render(
      <Dialog open onClose={vi.fn()}>
        <DialogTitle>Title</DialogTitle>
      </Dialog>
    );
    expect(screen.getByRole('dialog').closest('[data-slot="base"]')?.parentElement).toBe(document.body);
  });

  it('portals into the given container', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(
      <Dialog open onClose={vi.fn()} container={container}>
        <DialogTitle>Scoped</DialogTitle>
      </Dialog>
    );
    const dialog = screen.getByRole('dialog');
    expect(container).toContainElement(dialog);
    expect(dialog.closest('[data-slot="base"]')?.parentElement).toBe(container);
    container.remove();
  });

  it('falls back to document.body when container is null', () => {
    render(
      <Dialog open onClose={vi.fn()} container={null}>
        <DialogTitle>Title</DialogTitle>
      </Dialog>
    );
    expect(screen.getByRole('dialog').closest('[data-slot="base"]')?.parentElement).toBe(document.body);
  });

  it('renders nothing on the server, even when open', () => {
    const html = renderToString(
      <Dialog open onClose={vi.fn()}>
        <DialogTitle>Title</DialogTitle>
      </Dialog>
    );
    expect(html).toBe('');
  });
});

describe('Dialog accessibility', () => {
  it('is labelled by its title and described by its description', () => {
    render(
      <Dialog open onClose={vi.fn()}>
        <DialogHeader>
          <DialogTitle>Delete project?</DialogTitle>
          <DialogDescription>This can’t be undone.</DialogDescription>
        </DialogHeader>
      </Dialog>
    );
    const dialog = screen.getByRole('dialog', { name: 'Delete project?' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleDescription('This can’t be undone.');
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')!)).toHaveTextContent('Delete project?');
  });

  it('uses an id set on the title or description', () => {
    render(
      <Dialog open onClose={vi.fn()}>
        <DialogTitle id="my-title">Custom</DialogTitle>
        <DialogDescription id="my-desc">Details</DialogDescription>
      </Dialog>
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-labelledby', 'my-title');
    expect(dialog).toHaveAttribute('aria-describedby', 'my-desc');
  });

  it('omits aria-labelledby / aria-describedby when the parts are absent', () => {
    render(
      <Dialog open onClose={vi.fn()} aria-label="Quick settings">
        <p>No title here</p>
      </Dialog>
    );
    const dialog = screen.getByRole('dialog', { name: 'Quick settings' });
    expect(dialog).not.toHaveAttribute('aria-labelledby');
    expect(dialog).not.toHaveAttribute('aria-describedby');
  });

  it('lets explicit aria props override the wiring', () => {
    render(
      <>
        <span id="external">External label</span>
        <Dialog open onClose={vi.fn()} aria-labelledby="external">
          <DialogTitle>Title</DialogTitle>
        </Dialog>
      </>
    );
    expect(screen.getByRole('dialog', { name: 'External label' })).toBeInTheDocument();
  });

  it('gives each dialog its own ids', () => {
    render(
      <>
        <Dialog open onClose={vi.fn()}>
          <DialogTitle>One</DialogTitle>
        </Dialog>
        <Dialog open onClose={vi.fn()}>
          <DialogTitle>Two</DialogTitle>
        </Dialog>
      </>
    );
    expect(screen.getByRole('dialog', { name: 'One' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Two' })).toBeInTheDocument();
  });

  it('moves focus into the dialog when it opens after mounting', async () => {
    render(<ToggleHarness />);
    const trigger = screen.getByRole('button', { name: 'Open' });
    trigger.focus();
    fireEvent.click(trigger);
    await screen.findByRole('dialog');
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
  });

  it('wraps Tab inside the dialog', async () => {
    render(<ToggleHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    await screen.findByRole('dialog');
    const first = screen.getByRole('button', { name: 'First' });
    const last = screen.getByRole('button', { name: 'Last' });
    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(first).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(last).toHaveFocus();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    render(<ToggleHarness />);
    const trigger = screen.getByRole('button', { name: 'Open' });
    trigger.focus();
    fireEvent.click(trigger);
    await screen.findByRole('dialog');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveFocus();
    await waitForElementToBeRemoved(() => screen.queryByRole('dialog'));
  });
});
