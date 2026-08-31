// Presentational, but the size/striped/hoverable cascade is React context —
// which a Server Component cannot evaluate.
"use client";
import * as React from 'react';
import {
  tableRootVariants,
  wrapperVariants,
  headerBase,
  stickyHeaderBase,
  headVariants,
  rowVariants,
  cellVariants,
  gridlinesBase,
  footerBase,
  captionBase,
  type TableSize,
} from './Table.styles';

export type { TableSize } from './Table.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type TableAlign = 'left' | 'center' | 'right';
export type TableSlot = 'base' | 'table';

/* ------------------------------------------------------------------ */
/* Context — size and row presentation flow down to every cell so the
   sub-components stay prop-free at the call site.                     */

interface TableContextValue {
  size: TableSize;
  striped: boolean;
  hoverable: boolean;
}

const TableContext = React.createContext<TableContextValue>({
  size: 'md',
  striped: false,
  hoverable: true,
});

const useTable = () => React.useContext(TableContext);

/* ------------------------------------------------------------------ */
/* Table                                                               */

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Row density. Cascades to every head and cell. */
  size?: TableSize;
  /** Zebra striping on body rows. */
  striped?: boolean;
  /** Outer border + rounded container. */
  bordered?: boolean;
  /** Vertical gridlines between columns. */
  gridlines?: boolean;
  /** Row hover highlight. */
  hoverable?: boolean;
  /** Keep the header visible while the body scrolls. Pair with `maxHeight`. */
  stickyHeader?: boolean;
  /** Constrains the scroll container, e.g. `360` or `'24rem'`. */
  maxHeight?: number | string;
  /** Per-slot class overrides. `table` also merges with `className`. */
  classNames?: SlotClassNames<TableSlot>;
}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      size = 'md',
      striped = false,
      bordered = true,
      gridlines = false,
      hoverable = true,
      stickyHeader = false,
      maxHeight,
      className,
      classNames,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useMemo(
      () => ({ size, striped, hoverable }),
      [size, striped, hoverable]
    );

    return (
      <TableContext.Provider value={ctx}>
        <div
          data-slot="base"
          data-sticky-header={stickyHeader || undefined}
          className={cn(wrapperVariants({ bordered }), classNames?.base)}
          style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined}
        >
          <table
            ref={ref}
            data-slot="table"
            className={cn(
              tableRootVariants({ size }),
              gridlines && gridlinesBase,
              classNames?.table,
              className
            )}
            {...props}
          >
            {children}
          </table>
        </div>
      </TableContext.Provider>
    );
  }
);
Table.displayName = 'Table';

/* ------------------------------------------------------------------ */

export interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  /** Pin the header while the body scrolls. */
  sticky?: boolean;
}

export const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ sticky = false, className, ...props }, ref) => (
    <thead
      ref={ref}
      data-slot="header"
      className={cn(headerBase, sticky && stickyHeaderBase, className)}
      {...props}
    />
  )
);
TableHeader.displayName = 'TableHeader';

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} data-slot="body" className={className} {...props} />
  )
);
TableBody.displayName = 'TableBody';

export interface TableFooterProps extends React.HTMLAttributes<HTMLTableSectionElement> {}

export const TableFooter = React.forwardRef<HTMLTableSectionElement, TableFooterProps>(
  ({ className, ...props }, ref) => (
    <tfoot ref={ref} data-slot="footer" className={cn(footerBase, className)} {...props} />
  )
);
TableFooter.displayName = 'TableFooter';

/* ------------------------------------------------------------------ */

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
  /** Adds a pointer cursor; pair with `onClick`. */
  clickable?: boolean;
  /** Overrides the table-level hover highlight for this row (header rows opt out). */
  hoverable?: boolean;
  /** Overrides the table-level zebra striping for this row. */
  striped?: boolean;
}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ selected = false, clickable = false, hoverable, striped, className, ...props }, ref) => {
    const ctx = useTable();
    const rowHoverable = hoverable ?? ctx.hoverable;
    const rowStriped = striped ?? ctx.striped;
    return (
      <tr
        ref={ref}
        data-slot="row"
        data-selected={selected || undefined}
        aria-selected={selected || undefined}
        className={cn(
          rowVariants({ striped: rowStriped, hoverable: rowHoverable, selected, clickable }),
          className
        )}
        {...props}
      />
    );
  }
);
TableRow.displayName = 'TableRow';

/* ------------------------------------------------------------------ */

export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  align?: TableAlign;
}

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ align = 'left', className, ...props }, ref) => {
    const { size } = useTable();
    return (
      <th
        ref={ref}
        scope="col"
        data-slot="head"
        className={cn(headVariants({ size, align }), className)}
        {...props}
      />
    );
  }
);
TableHead.displayName = 'TableHead';

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  align?: TableAlign;
}

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ align = 'left', className, ...props }, ref) => {
    const { size } = useTable();
    return (
      <td
        ref={ref}
        data-slot="cell"
        className={cn(cellVariants({ size, align }), className)}
        {...props}
      />
    );
  }
);
TableCell.displayName = 'TableCell';

export interface TableCaptionProps extends React.HTMLAttributes<HTMLTableCaptionElement> {}

export const TableCaption = React.forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  ({ className, ...props }, ref) => (
    <caption ref={ref} data-slot="caption" className={cn(captionBase, className)} {...props} />
  )
);
TableCaption.displayName = 'TableCaption';
