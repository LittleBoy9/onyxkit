import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DescriptionList } from './DescriptionList';

describe('DescriptionList', () => {
  it('renders items', () => {
    render(
      <DescriptionList
        items={[
          { term: 'Name', detail: 'John Doe' },
          { term: 'Email', detail: 'john@example.com' },
        ]}
      />
    );
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });

  it('uses dl element', () => {
    const { container } = render(
      <DescriptionList items={[{ term: 'A', detail: 'B' }]} />
    );
    expect(container.querySelector('dl')).toBeInTheDocument();
    expect(container.querySelector('dt')).toHaveTextContent('A');
    expect(container.querySelector('dd')).toHaveTextContent('B');
  });
});
