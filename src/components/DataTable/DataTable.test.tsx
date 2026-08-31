import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { DataTable, type DataTableColumn } from './DataTable';

type Row = { id: string; name: string; qty: number };

const rows: Row[] = [
  { id: '1', name: 'Cherry', qty: 3 },
  { id: '2', name: 'Apple', qty: 10 },
  { id: '3', name: 'Banana', qty: 7 },
];

const columns: DataTableColumn<Row>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'qty', header: 'Qty', sortable: true, align: 'right' },
];

const bodyNames = () =>
  within(screen.getAllByRole('rowgroup')[1])
    .getAllByRole('row')
    .map((r) => r.querySelectorAll('td')[0].textContent);

describe('DataTable', () => {
  it('renders rows from data', () => {
    render(<DataTable columns={columns} data={rows} rowKey={(r) => r.id} />);
    expect(bodyNames()).toEqual(['Cherry', 'Apple', 'Banana']);
  });

  it('sorts ascending, then descending, then clears', () => {
    render(<DataTable columns={columns} data={rows} rowKey={(r) => r.id} />);
    const header = screen.getByRole('button', { name: /name/i });

    fireEvent.click(header);
    expect(bodyNames()).toEqual(['Apple', 'Banana', 'Cherry']);

    fireEvent.click(header);
    expect(bodyNames()).toEqual(['Cherry', 'Banana', 'Apple']);

    fireEvent.click(header);
    expect(bodyNames()).toEqual(['Cherry', 'Apple', 'Banana']);
  });

  it('sorts numerically, not lexicographically', () => {
    render(<DataTable columns={columns} data={rows} rowKey={(r) => r.id} />);
    fireEvent.click(screen.getByRole('button', { name: /qty/i }));
    expect(bodyNames()).toEqual(['Cherry', 'Banana', 'Apple']); // 3, 7, 10
  });

  it('filters via global search', () => {
    render(<DataTable columns={columns} data={rows} rowKey={(r) => r.id} searchable />);
    fireEvent.change(screen.getByPlaceholderText('Search…'), { target: { value: 'an' } });
    expect(bodyNames()).toEqual(['Banana']);
  });

  it('paginates and reports the visible range', () => {
    render(<DataTable columns={columns} data={rows} rowKey={(r) => r.id} paginated pageSize={2} />);
    expect(bodyNames()).toHaveLength(2);
    expect(screen.getByText('1–2 of 3')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /next page/i }));
    expect(bodyNames()).toEqual(['Banana']);
  });

  it('supports multiple row selection with select-all', () => {
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        columns={columns}
        data={rows}
        rowKey={(r) => r.id}
        selectionMode="multiple"
        onSelectionChange={onSelectionChange}
      />
    );
    fireEvent.click(screen.getByLabelText('Select all rows on this page'));
    expect(onSelectionChange).toHaveBeenCalledWith(['1', '2', '3']);
  });

  it('expands a row on demand', () => {
    render(
      <DataTable
        columns={columns}
        data={rows}
        rowKey={(r) => r.id}
        expandedContent={(r) => <span>detail for {r.name}</span>}
      />
    );
    expect(screen.queryByText('detail for Cherry')).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /expand row/i })[0]);
    expect(screen.getByText('detail for Cherry')).toBeInTheDocument();
  });

  it('shows the empty message when there is no data', () => {
    render(<DataTable columns={columns} data={[]} emptyMessage="Nothing here" />);
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  it('renders skeleton rows while loading', () => {
    const { container } = render(<DataTable columns={columns} data={[]} loading loadingRows={3} />);
    expect(container.querySelectorAll('.animate-pulse').length).toBe(3 * columns.length);
  });

  it('exposes sort direction to assistive tech', () => {
    render(<DataTable columns={columns} data={rows} rowKey={(r) => r.id} />);
    fireEvent.click(screen.getByRole('button', { name: /name/i }));
    expect(screen.getByRole('columnheader', { name: /name/i })).toHaveAttribute('aria-sort', 'ascending');
  });
});
