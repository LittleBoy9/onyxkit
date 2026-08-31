import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TreeView, type TreeNode } from './TreeView';

const nodes: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      { id: 'components', label: 'components', children: [
        { id: 'button', label: 'Button.tsx' },
        { id: 'card', label: 'Card.tsx' },
      ]},
      { id: 'index', label: 'index.ts' },
    ],
  },
  { id: 'readme', label: 'README.md' },
  { id: 'locked', label: 'locked.txt', disabled: true },
];

describe('TreeView', () => {
  it('exposes tree semantics', () => {
    render(<TreeView nodes={nodes} />);
    expect(screen.getByRole('tree')).toBeInTheDocument();
    expect(screen.getAllByRole('treeitem').length).toBeGreaterThan(0);
  });

  it('only renders children of expanded branches', () => {
    render(<TreeView nodes={nodes} />);
    expect(screen.queryByText('components')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Expand' }));
    expect(screen.getByText('components')).toBeInTheDocument();
  });

  it('honours defaultExpandedIds', () => {
    render(<TreeView nodes={nodes} defaultExpandedIds={['src', 'components']} />);
    expect(screen.getByText('Button.tsx')).toBeInTheDocument();
  });

  it('sets aria-expanded and aria-level', () => {
    render(<TreeView nodes={nodes} defaultExpandedIds={['src']} />);
    const src = screen.getByText('src').closest('[role="treeitem"]');
    expect(src).toHaveAttribute('aria-expanded', 'true');
    expect(src).toHaveAttribute('aria-level', '1');
    const child = screen.getByText('index.ts').closest('[role="treeitem"]');
    expect(child).toHaveAttribute('aria-level', '2');
  });

  it('selects without toggling expansion', () => {
    // Regression: clicking a branch used to both select AND expand it, so a
    // folder could not be selected on its own.
    const onSelectionChange = vi.fn();
    render(<TreeView nodes={nodes} onSelectionChange={onSelectionChange} />);
    fireEvent.click(screen.getByText('src'));
    expect(onSelectionChange).toHaveBeenCalledWith(['src']);
    expect(screen.queryByText('components')).not.toBeInTheDocument();
  });

  it('supports checkbox selection cascading to descendants', () => {
    const onSelectionChange = vi.fn();
    render(
      <TreeView
        nodes={nodes}
        selectionMode="checkbox"
        defaultExpandedIds={['src', 'components']}
        onSelectionChange={onSelectionChange}
      />
    );
    fireEvent.click(screen.getByLabelText('components'));
    expect(onSelectionChange).toHaveBeenCalledWith(
      expect.arrayContaining(['components', 'button', 'card'])
    );
  });

  it('ignores disabled nodes', () => {
    const onSelectionChange = vi.fn();
    render(<TreeView nodes={nodes} onSelectionChange={onSelectionChange} />);
    fireEvent.click(screen.getByText('locked.txt'));
    expect(onSelectionChange).not.toHaveBeenCalled();
  });

  it('filters to matches and their ancestors, highlighting the match', () => {
    render(<TreeView nodes={nodes} filter="button" />);
    // the matched run is wrapped in <mark>, so the label text is split
    const visible = screen.getAllByRole('treeitem').map((n) => n.textContent);
    expect(visible.some((t) => t?.includes('Button.tsx'))).toBe(true);
    expect(visible.some((t) => t?.includes('src'))).toBe(true);        // ancestor kept
    expect(visible.some((t) => t?.includes('README.md'))).toBe(false);
    expect(screen.getByText('Button', { selector: 'mark' })).toBeInTheDocument();
  });

  it('shows the empty message when nothing matches', () => {
    render(<TreeView nodes={nodes} filter="zzzz" emptyMessage="Nothing found" />);
    expect(screen.getByText('Nothing found')).toBeInTheDocument();
  });

  it('navigates with the keyboard', () => {
    render(<TreeView nodes={nodes} defaultExpandedIds={['src']} />);
    const tree = screen.getByRole('tree');

    // ArrowRight on a collapsed branch expands it
    fireEvent.keyDown(tree, { key: 'ArrowLeft' });
    expect(screen.getByText('src').closest('[role="treeitem"]')).toHaveAttribute('aria-expanded', 'false');
    fireEvent.keyDown(tree, { key: 'ArrowRight' });
    expect(screen.getByText('src').closest('[role="treeitem"]')).toHaveAttribute('aria-expanded', 'true');
  });

  it('selects with Enter', () => {
    const onSelectionChange = vi.fn();
    render(<TreeView nodes={nodes} onSelectionChange={onSelectionChange} />);
    fireEvent.keyDown(screen.getByRole('tree'), { key: 'Enter' });
    expect(onSelectionChange).toHaveBeenCalledWith(['src']);
  });

  it('renders a custom icon and trailing content', () => {
    render(
      <TreeView
        nodes={[{ id: 'a', label: 'A', icon: <svg data-testid="ico" />, trailing: <span>12</span> }]}
      />
    );
    expect(screen.getByTestId('ico')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
  });
});
