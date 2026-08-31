import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FileUpload } from './FileUpload';

// jsdom does not implement object URLs. Holding the mocks in locals keeps the
// assertions off unbound method references.
const createObjectURL = vi.fn(() => 'blob:preview');
const revokeObjectURL = vi.fn();

beforeAll(() => {
  URL.createObjectURL = createObjectURL;
  URL.revokeObjectURL = revokeObjectURL;
});

const file = (name: string, type: string, size = 100) => {
  const f = new File(['x'], name, { type });
  Object.defineProperty(f, 'size', { value: size });
  return f;
};

const drop = (zone: HTMLElement, files: File[]) =>
  fireEvent.drop(zone, { dataTransfer: { files, types: ['Files'] } });

const zone = () => screen.getByRole('button', { name: /upload/i });

describe('FileUpload', () => {
  it('accepts dropped files', () => {
    const onFilesChange = vi.fn();
    render(<FileUpload onFilesChange={onFilesChange} multiple />);
    drop(zone(), [file('a.png', 'image/png'), file('b.png', 'image/png')]);
    expect(onFilesChange).toHaveBeenCalled();
    expect(onFilesChange.mock.calls[0][0]).toHaveLength(2);
  });

  it('enforces `accept` on drop, not just via the input', () => {
    // Regression: drops previously bypassed `accept` entirely.
    const onReject = vi.fn();
    const onFilesChange = vi.fn();
    render(<FileUpload accept="image/*" onReject={onReject} onFilesChange={onFilesChange} />);
    drop(zone(), [file('notes.pdf', 'application/pdf')]);
    expect(onReject).toHaveBeenCalledWith([expect.objectContaining({ reason: 'type' })]);
    expect(onFilesChange.mock.calls[0][0]).toHaveLength(0);
  });

  it('rejects files over maxSize and explains why', () => {
    const onReject = vi.fn();
    render(<FileUpload maxSize={50} onReject={onReject} />);
    drop(zone(), [file('big.png', 'image/png', 500)]);
    expect(onReject).toHaveBeenCalledWith([expect.objectContaining({ reason: 'size' })]);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('caps the list at maxFiles', () => {
    const onFilesChange = vi.fn();
    render(<FileUpload multiple maxFiles={2} onFilesChange={onFilesChange} />);
    drop(zone(), [file('a.png', 'image/png'), file('b.png', 'image/png'), file('c.png', 'image/png')]);
    expect(onFilesChange.mock.calls[0][0]).toHaveLength(2);
  });

  it('keeps only one file when not multiple', () => {
    const onFilesChange = vi.fn();
    render(<FileUpload onFilesChange={onFilesChange} />);
    drop(zone(), [file('a.png', 'image/png'), file('b.png', 'image/png')]);
    expect(onFilesChange.mock.calls[0][0]).toHaveLength(1);
  });

  it('creates and revokes preview URLs for images', () => {
    render(<FileUpload />);
    drop(zone(), [file('a.png', 'image/png')]);
    expect(createObjectURL).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /remove a\.png/i }));
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview');
  });

  it('renders a custom icon and title', () => {
    render(<FileUpload icon={<svg data-testid="ico" />} title="Drop your avatar" />);
    expect(screen.getByTestId('ico')).toBeInTheDocument();
    expect(screen.getByText('Drop your avatar')).toBeInTheDocument();
  });

  it('applies size and explicit height', () => {
    const { container, rerender } = render(<FileUpload size="sm" />);
    expect(container.querySelector('[data-slot="dropzone"]')).toHaveClass('py-6');
    rerender(<FileUpload size="lg" height={240} />);
    const dz = container.querySelector('[data-slot="dropzone"]');
    expect(dz).toHaveClass('py-14');
    expect(dz).toHaveStyle({ height: '240px' });
  });

  it('does not accept files when disabled', () => {
    const onFilesChange = vi.fn();
    render(<FileUpload disabled onFilesChange={onFilesChange} />);
    drop(screen.getByRole('button', { name: /upload/i }), [file('a.png', 'image/png')]);
    expect(onFilesChange).not.toHaveBeenCalled();
  });

  it('derives a hint from accept and maxSize', () => {
    render(<FileUpload accept="image/*" maxSize={2 * 1024 * 1024} />);
    expect(screen.getByText(/Accepts image\/\* · up to 2\.0 MB/)).toBeInTheDocument();
  });
});
