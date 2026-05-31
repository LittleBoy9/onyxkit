import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PasswordInput } from './PasswordInput';

describe('PasswordInput', () => {
  it('renders as password input by default', () => {
    render(<PasswordInput placeholder="Enter password" />);
    expect(screen.getByPlaceholderText('Enter password')).toHaveAttribute('type', 'password');
  });

  it('toggles visibility when clicking toggle button', () => {
    render(<PasswordInput />);
    const toggle = screen.getByLabelText('Show password');
    expect(document.querySelector('input[type="password"]')).toBeInTheDocument();
    fireEvent.click(toggle);
    expect(document.querySelector('input[type="text"]')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<PasswordInput ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
