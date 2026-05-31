import * as React from 'react';
import {
  simpleTableWrapperStyles,
  simpleTableStyles,
  simpleTableHeaderStyles,
  simpleTableHeaderCellStyles,
  simpleTableRowStyles,
  simpleTableCellStyles,
  simpleTableFooterStyles,
} from './SimpleTable.styles';
import { cn } from '../../utils/cn';

export interface SimpleTableColumn<T> {
  key: string;
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

export interface SimpleTableProps<T> extends React.HTMLAttributes<HTMLDivElement> {
  columns: SimpleTableColumn<T>[];
  data: T[];
  footer?: React.ReactNode;
}

export function SimpleTable<T extends Record<string, unknown>>({
  columns,
  data,
  footer,
  className,
  ...props
}: SimpleTableProps<T>) {
  return (
    <div className={simpleTableWrapperStyles(className)} {...props}>
      <table className={simpleTableStyles()}>
        <thead className={simpleTableHeaderStyles()}>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={cn(simpleTableHeaderCellStyles(), col.className)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className={simpleTableRowStyles()}>
              {columns.map((col) => (
                <td key={col.key} className={cn(simpleTableCellStyles(), col.className)}>
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {footer && (
          <tfoot className={simpleTableFooterStyles()}>
            <tr>
              <td colSpan={columns.length} className={simpleTableCellStyles()}>
                {footer}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
