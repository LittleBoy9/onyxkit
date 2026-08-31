import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { AvatarGroup } from './AvatarGroup';
import { Avatar } from '../Avatar/Avatar';

const people = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Edsger Dijkstra'];
const avatars = (n: number) => people.slice(0, n).map((name) => <Avatar key={name} name={name} />);

describe('AvatarGroup', () => {
  it('shows every avatar when under the limit', () => {
    const { container } = render(<AvatarGroup limit={3}>{avatars(2)}</AvatarGroup>);
    expect(container.querySelectorAll('[data-slot="item"]')).toHaveLength(2);
    expect(container.querySelector('[data-slot="overflow"]')).not.toBeInTheDocument();
  });

  it('caps at the limit and counts the rest', () => {
    const { container } = render(<AvatarGroup limit={3}>{avatars(5)}</AvatarGroup>);
    expect(container.querySelectorAll('[data-slot="item"]')).toHaveLength(3);
    expect(screen.getByText('+2')).toBeInTheDocument();
  });

  it('shows no overflow chip at exactly the limit', () => {
    const { container } = render(<AvatarGroup limit={3}>{avatars(3)}</AvatarGroup>);
    expect(container.querySelector('[data-slot="overflow"]')).not.toBeInTheDocument();
  });

  it('defaults to a limit of three', () => {
    const { container } = render(<AvatarGroup>{avatars(5)}</AvatarGroup>);
    expect(container.querySelectorAll('[data-slot="item"]')).toHaveLength(3);
    expect(screen.getByText('+2')).toBeInTheDocument();
  });

  it('handles an empty group', () => {
    const { container } = render(<AvatarGroup>{[]}</AvatarGroup>);
    expect(container.querySelectorAll('[data-slot="item"]')).toHaveLength(0);
    expect(container.querySelector('[data-slot="overflow"]')).not.toBeInTheDocument();
  });

  it('forwards its ref and merges className and slots', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <AvatarGroup ref={ref} className="custom-x" limit={1} classNames={{ overflow: 'custom-overflow' }}>
        {avatars(3)}
      </AvatarGroup>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('custom-x');
    expect(container.querySelector('[data-slot="overflow"]')).toHaveClass('custom-overflow');
  });
});
