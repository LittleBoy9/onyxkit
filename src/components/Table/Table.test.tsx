import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption } from './Table';

function Basic(props: React.ComponentProps<typeof Table> = {}) {
  return (
    <Table {...props}>
      <TableCaption>Caption text</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead align="right">Count</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow selected>
          <TableCell>Ada</TableCell>
          <TableCell align="right">3</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell align="right">3</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

describe('Table', () => {
  it('renders a semantic table with all sections', () => {
    render(<Basic />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getByText('Caption text')).toBeInTheDocument();
    expect(screen.getByText('Total')).toBeInTheDocument();
  });

  it('cascades size from the root to heads and cells', () => {
    const { rerender } = render(<Basic size="sm" />);
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveClass('h-8');
    rerender(<Basic size="lg" />);
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveClass('h-12');
  });

  it('marks selected rows for assistive tech', () => {
    render(<Basic />);
    const row = screen.getByText('Ada').closest('tr');
    expect(row).toHaveAttribute('aria-selected', 'true');
    expect(row).toHaveAttribute('data-selected');
  });

  it('applies alignment per cell', () => {
    render(<Basic />);
    expect(screen.getByRole('columnheader', { name: 'Count' })).toHaveClass('text-right');
  });

  it('constrains height when maxHeight is set', () => {
    const { container } = render(<Basic maxHeight={200} />);
    expect(container.querySelector('[data-slot="base"]')).toHaveStyle({ maxHeight: '200px' });
  });
});
