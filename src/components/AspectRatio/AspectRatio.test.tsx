import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { AspectRatio } from './AspectRatio';

describe('AspectRatio', () => {
  it('renders children', () => {
    const { getByText } = render(
      <AspectRatio>
        <div>Content</div>
      </AspectRatio>
    );
    expect(getByText('Content')).toBeInTheDocument();
  });

  it('sets padding based on ratio', () => {
    const { container } = render(
      <AspectRatio ratio={4 / 3}>
        <div>Content</div>
      </AspectRatio>
    );
    expect(container.firstChild).toHaveStyle('padding-bottom: 75%');
  });

  it('forwards ref', () => {
    const ref = { current: null as HTMLDivElement | null };
    render(
      <AspectRatio ref={ref}>
        <div>Content</div>
      </AspectRatio>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
