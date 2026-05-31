import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { ScrollArea } from './ScrollArea';

describe('ScrollArea', () => {
  it('renders children', () => {
    const { getByText } = render(
      <ScrollArea>
        <div>Scrollable content</div>
      </ScrollArea>
    );
    expect(getByText('Scrollable content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLDivElement | null };
    render(
      <ScrollArea ref={ref}>
        <div>Content</div>
      </ScrollArea>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
