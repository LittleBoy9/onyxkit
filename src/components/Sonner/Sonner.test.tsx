import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import { SonnerProvider, useSonner } from './Sonner';

function Harness() {
  const { addToast, removeToast, promise } = useSonner();
  return (
    <>
      <button onClick={() => addToast({ type: 'success', title: 'Saved', description: 'All good' })}>
        add
      </button>
      <button onClick={() => addToast({ type: 'error', title: 'Failed', duration: Infinity })}>
        sticky
      </button>
      <button
        onClick={() => {
          const id = addToast({ type: 'info', title: 'Removable' });
          removeToast(id);
        }}
      >
        add-remove
      </button>
      <button
        onClick={() =>
          void promise(Promise.resolve('ok'), { loading: 'Working', success: 'Done', error: 'Oops' })
        }
      >
        promise-ok
      </button>
      <button
        onClick={() =>
          void promise(Promise.reject(new Error('x')), { loading: 'Working', success: 'Done', error: 'Oops' }).catch(() => {})
        }
      >
        promise-fail
      </button>
    </>
  );
}

const setup = () => render(<SonnerProvider><Harness /></SonnerProvider>);
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('Sonner', () => {
  it('throws outside its provider', () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Harness />)).toThrow(/SonnerProvider/);
    quiet.mockRestore();
  });

  it('shows a toast with its title and description', () => {
    setup();
    click('add');
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('All good')).toBeInTheDocument();
  });

  it('stacks several toasts', () => {
    setup();
    click('add');
    click('sticky');
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('Failed')).toBeInTheDocument();
  });

  it('gives each toast a distinct id so removing one leaves the rest', () => {
    setup();
    click('add');
    click('add-remove');
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.queryByText('Removable')).not.toBeInTheDocument();
  });

  it('dismisses on its own after the duration', () => {
    vi.useFakeTimers();
    try {
      setup();
      click('add');
      expect(screen.getByText('Saved')).toBeInTheDocument();
      act(() => { vi.advanceTimersByTime(5000); });
      expect(screen.queryByText('Saved')).not.toBeInTheDocument();
    } finally { vi.useRealTimers(); }
  });

  // A toast asking you to wait must not disappear while you are waiting.
  it('keeps a toast with an infinite duration', () => {
    vi.useFakeTimers();
    try {
      setup();
      click('sticky');
      act(() => { vi.advanceTimersByTime(20000); });
      expect(screen.getByText('Failed')).toBeInTheDocument();
    } finally { vi.useRealTimers(); }
  });

  it('moves a promise toast from loading to success', async () => {
    setup();
    click('promise-ok');
    expect(screen.getByText('Working')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Done')).toBeInTheDocument());
    expect(screen.queryByText('Working')).not.toBeInTheDocument();
  });

  it('moves a promise toast to the error message when it rejects', async () => {
    setup();
    click('promise-fail');
    await waitFor(() => expect(screen.getByText('Oops')).toBeInTheDocument());
  });
});
