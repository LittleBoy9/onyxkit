import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BottomNavigation } from './BottomNavigation';

describe('BottomNavigation', () => {
  it('renders items', () => {
    render(
      <BottomNavigation
        items={[
          { value: 'home', label: 'Home', icon: <span>H</span> },
          { value: 'profile', label: 'Profile', icon: <span>P</span> },
        ]}
      />
    );
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
  });

  it('highlights active item', () => {
    render(
      <BottomNavigation
        value="home"
        items={[
          { value: 'home', label: 'Home', icon: <span>H</span> },
          { value: 'profile', label: 'Profile', icon: <span>P</span> },
        ]}
      />
    );
    expect(screen.getByText('Home').parentElement).toHaveClass('text-veil-accent');
  });

  it('calls onValueChange when clicking item', () => {
    const handleChange = vi.fn();
    render(
      <BottomNavigation
        onValueChange={handleChange}
        items={[
          { value: 'home', label: 'Home', icon: <span>H</span> },
        ]}
      />
    );
    fireEvent.click(screen.getByText('Home'));
    expect(handleChange).toHaveBeenCalledWith('home');
  });
});
