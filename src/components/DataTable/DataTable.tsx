import * as React from 'react';
import {
  dataTableWrapperStyles,
  dataTableStyles,
  dataTableHeaderStyles,
  dataTableHeaderCellStyles,
  dataTableRowStyles,
  dataTableCellStyles,
  dataTableFooterStyles,
  dataTableSortIconStyles,
} from './DataTable.styles';
import { cn } from '../../utils/cn';

export interface DataTableColumn<T> {
  key: string;
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  sortable?: boolean;
}

export interface DataTableProps<T> extends React.HTMLAttributes<HTMLDivElement> {
  columns: DataTableColumn<T>[];
  data: T[];
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (column: string) => void;
  footer?: React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  sortColumn,
  sortDirection,
  onSort,
  footer,
  className,
  ...props
}: DataTableProps<T>) {
  return (
    <div className={dataTableWrapperStyles(className)} {...props}>
      <table className={dataTableStyles()}>
        <thead className={dataTableHeaderStyles()}>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={cn(
                  dataTableHeaderCellStyles(),
                  column.sortable && 'cursor-pointer select-none hover:text-veil-text-primary'
                )}
                onClick={() => column.sortable && onSort?.(column.key)}
              >
                <div className="flex items-center">
                  {column.header}
                  {column.sortable && sortColumn === column.key && (
                    <span className={dataTableSortIconStyles()}>
                      {sortDirection === 'asc' ? (
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3">
                          <path d="M7.14645 2.14645C7.34171 1.95118 7.65829 1.95118 7.85355 2.14645L11.8536 6.14645C12.0488 6.34171 12.0488 6.65829 11.8536 6.85355C11.6583 7.04882 11.3417 7.04882 11.1464 6.85355L8 3.70711L8 12.5C8 12.7761 7.77614 13 7.5 13C7.22386 13 7 12.7761 7 12.5L7 3.70711L3.85355 6.85355C3.65829 7.04882 3.34171 7.04882 3.14645 6.85355C2.95118 6.65829 2.95118 6.34171 3.14645 6.14645L7.14645 2.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3">
                          <path d="M7.5 2C7.77614 2 8 2.22386 8 2.5L8 11.2929L11.1464 8.14645C11.3417 7.95118 11.6583 7.95118 11.8536 8.14645C12.0488 8.34171 12.0488 8.65829 11.8536 8.85355L7.85355 12.8536C7.65829 13.0488 7.34171 13.0488 7.14645 12.8536L3.14645 8.85355C2.95118 8.65829 2.95118 8.34171 3.14645 8.14645C3.34171 7.95118 3.65829 7.95118 3.85355 8.14645L7 11.2929L7 2.5C7 2.22386 7.22386 2 7.5 2Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                        </svg>
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className={dataTableRowStyles()}>
              {columns.map((column) => (
                <td key={column.key} className={dataTableCellStyles()}>
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {footer && <tfoot className={dataTableFooterStyles()}>{footer}</tfoot>}
      </table>
    </div>
  );
}
