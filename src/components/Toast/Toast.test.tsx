import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToastItem, ToastProvider, useToast } from './Toast';

describe('Toast', () => {
  it('renders toast with title and description', () => {
    render(
      <ToastItem
        id="1"
        variant="default"
        title="Success"
        description="Operation completed"
      />
    );
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(screen.getByText('Operation completed')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    const { rerender } = render(<ToastItem id="1" variant="success" title="Success" />);
    expect(screen.getByRole('status')).toHaveClass('bg-onyx-success/10');

    rerender(<ToastItem id="1" variant="error" title="Error" />);
    expect(screen.getByRole('status')).toHaveClass('bg-onyx-danger/10');
  });

  it('calls onDismiss when clicking dismiss', () => {
    const handleDismiss = vi.fn();
    render(<ToastItem id="1" title="Test" onDismiss={handleDismiss} />);
    fireEvent.click(screen.getByLabelText('Dismiss notification'));
    expect(handleDismiss).toHaveBeenCalledWith('1');
  });
});

// Helper to test useToast hook
function ToastTrigger() {
  const { addToast } = useToast();
  return <button onClick={() => addToast({ title: 'Hello' })}>Add Toast</button>;
}

describe('useToast', () => {
  it('adds a toast', () => {
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText('Add Toast'));
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
