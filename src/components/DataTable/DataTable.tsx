'use client';

import * as React from 'react';
import {
  Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption,
  type TableSize,
} from '../Table/Table';
import {
  toolbarBase, sortButtonBase, sortIconBase, sortRankBase, filterInputBase,
  emptyBase, paginationBarBase, resizeHandleBase, expandButtonBase, checkboxBase,
} from './DataTable.styles';
import { useDataTable, toText, type DataTableColumn, type SortState } from './useDataTable';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type { DataTableColumn, SortState } from './useDataTable';

export type DataTableSlot =
  | 'base' | 'toolbar' | 'search' | 'table' | 'thead' | 'headerRow' | 'th'
  | 'tbody' | 'row' | 'cell' | 'tfoot' | 'empty' | 'pagination' | 'expandedRow';

export type SelectionMode = 'none' | 'single' | 'multiple';

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  /** Stable identity per row. Defaults to the array index. */
  rowKey?: (row: T, index: number) => string;

  /* sorting */
  sortable?: boolean;
  /** Allow stacking sorts across columns (shows a rank badge). */
  multiSort?: boolean;
  sort?: SortState[];
  defaultSort?: SortState[];
  onSortChange?: (sort: SortState[]) => void;

  /* filtering */
  searchable?: boolean;
  searchPlaceholder?: string;
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
  /** Render a filter input under each `filterable` column header. */
  columnFilters?: boolean;

  /* pagination */
  paginated?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  page?: number;
  onPageChange?: (page: number) => void;

  /* selection */
  selectionMode?: SelectionMode;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;

  /* expansion */
  expandedContent?: (row: T) => React.ReactNode;
  expandedKeys?: string[];
  onExpandedChange?: (keys: string[]) => void;

  /* column tools */
  columnVisibility?: boolean;
  resizableColumns?: boolean;

  /* presentation */
  size?: TableSize;
  striped?: boolean;
  bordered?: boolean;
  gridlines?: boolean;
  hoverable?: boolean;
  stickyHeader?: boolean;
  maxHeight?: number | string;

  loading?: boolean;
  loadingRows?: number;
  emptyMessage?: React.ReactNode;
  caption?: React.ReactNode;
  /** Extra controls rendered on the right of the toolbar. */
  toolbar?: React.ReactNode;
  showFooter?: boolean;
  onRowClick?: (row: T, index: number) => void;

  className?: string;
  classNames?: SlotClassNames<DataTableSlot>;
}

/* ── icons ── */
const ChevronUp = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 15 15" fill="none" className={className}>
    <path d="M4 9.5 7.5 6l3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ChevronDown = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 15 15" fill="none" className={className}>
    <path d="M4 5.5 7.5 9l3.5-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const SortNeutral = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 15 15" fill="none" className={className}>
    <path d="M5 6.2 7.5 3.7 10 6.2M5 8.8l2.5 2.5L10 8.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function DataTable<T>({
  columns,
  data,
  rowKey = (_row, index) => String(index),

  sortable = true,
  multiSort = false,
  sort,
  defaultSort,
  onSortChange,

  searchable = false,
  searchPlaceholder = 'Search…',
  globalFilter,
  onGlobalFilterChange,
  columnFilters = false,

  paginated = false,
  pageSize,
  pageSizeOptions = [5, 10, 25, 50],
  page,
  onPageChange,

  selectionMode = 'none',
  selectedKeys,
  defaultSelectedKeys = [],
  onSelectionChange,

  expandedContent,
  expandedKeys,
  onExpandedChange,

  columnVisibility = false,
  resizableColumns = false,

  size = 'md',
  striped = false,
  bordered = true,
  gridlines = false,
  hoverable = true,
  stickyHeader = false,
  maxHeight,

  loading = false,
  loadingRows = 5,
  emptyMessage = 'No results.',
  caption,
  toolbar,
  showFooter = false,
  onRowClick,

  className,
  classNames,
}: DataTableProps<T>) {
  const t = useDataTable<T>({
    data, columns, rowKey, multiSort,
    sort, defaultSort, onSortChange,
    globalFilter, defaultGlobalFilter: '', onGlobalFilterChange,
    paginated, pageSize, defaultPageSize: pageSize ?? 10, page, defaultPage: 1, onPageChange,
    selectedKeys, defaultSelectedKeys, onSelectionChange,
    expandedKeys, defaultExpandedKeys: [], onExpandedChange,
  });

  const [widths, setWidths] = React.useState<Record<string, number>>({});
  const selectable = selectionMode !== 'none';
  const expandable = Boolean(expandedContent);
  const leadingCols = (selectable ? 1 : 0) + (expandable ? 1 : 0);
  const colSpan = t.visibleColumns.length + leadingCols;

  const startResize = (key: string, event: React.PointerEvent<HTMLSpanElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const th = event.currentTarget.parentElement;
    const startX = event.clientX;
    const startW = th?.getBoundingClientRect().width ?? 120;
    const move = (e: PointerEvent) => {
      const col = columns.find((c) => c.key === key);
      const next = Math.max(col?.minWidth ?? 60, startW + e.clientX - startX);
      setWidths((prev) => ({ ...prev, [key]: next }));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const showToolbar = searchable || columnVisibility || Boolean(toolbar);

  // A custom `pageSize` that isn't in `pageSizeOptions` would leave the selector
  // showing a value the table isn't actually using.
  const sizeOptions = React.useMemo(
    () => [...new Set([...pageSizeOptions, t.rowsPerPage])].sort((a, b) => a - b),
    [pageSizeOptions, t.rowsPerPage]
  );

  return (
    <div
      data-slot="base"
      className={cn(
        'w-full overflow-hidden',
        bordered && 'rounded-veil-lg border border-veil-border',
        classNames?.base,
        className
      )}
    >
      {showToolbar && (
        <div data-slot="toolbar" className={cn(toolbarBase, classNames?.toolbar)}>
          {searchable ? (
            <input
              data-slot="search"
              value={t.search}
              onChange={(e) => { t.setSearch(e.target.value); t.setPage(1); }}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className={cn(filterInputBase, 'max-w-xs py-1.5', classNames?.search)}
            />
          ) : <span />}

          <div className="flex items-center gap-2">
            {toolbar}
            {columnVisibility && (
              <details className="relative">
                <summary className="cursor-pointer list-none rounded-veil border border-veil-border px-2.5 py-1.5 text-xs text-veil-text-secondary transition-colors hover:text-veil-text-primary">
                  Columns
                </summary>
                <div className="absolute right-0 z-20 mt-1 min-w-[180px] rounded-veil border border-veil-border bg-veil-surface-elevated p-1 shadow-veil-overlay">
                  {columns.map((c) => (
                    <label
                      key={c.key}
                      className={cn(
                        'flex cursor-pointer items-center gap-2 rounded-veil-xs px-2 py-1.5 text-xs text-veil-text-secondary hover:bg-veil-text-primary/[0.05]',
                        c.alwaysVisible && 'cursor-not-allowed opacity-50'
                      )}
                    >
                      <input
                        type="checkbox"
                        className={checkboxBase}
                        checked={!t.hiddenKeys.includes(c.key)}
                        disabled={c.alwaysVisible}
                        onChange={() => t.toggleColumn(c.key)}
                      />
                      {typeof c.header === 'string' ? c.header : c.key}
                    </label>
                  ))}
                </div>
              </details>
            )}
          </div>
        </div>
      )}

      <Table
        size={size}
        striped={striped}
        bordered={false}
        gridlines={gridlines}
        hoverable={hoverable}
        stickyHeader={stickyHeader}
        maxHeight={maxHeight}
        classNames={{ table: classNames?.table }}
      >
        {caption && <TableCaption>{caption}</TableCaption>}

        <TableHeader sticky={stickyHeader} className={classNames?.thead}>
          <TableRow hoverable={false} className={classNames?.headerRow}>
            {expandable && <TableHead className="w-10" aria-label="Expand" />}
            {selectable && (
              <TableHead className="w-10">
                {selectionMode === 'multiple' && (
                  <input
                    type="checkbox"
                    aria-label="Select all rows on this page"
                    className={checkboxBase}
                    checked={t.allOnPageSelected}
                    ref={(el) => { if (el) el.indeterminate = t.someOnPageSelected; }}
                    onChange={t.toggleAllOnPage}
                  />
                )}
              </TableHead>
            )}

            {t.visibleColumns.map((col) => {
              const active = t.sortFor(col.key);
              const canSort = sortable && col.sortable !== false;
              const rank = multiSort ? t.sortState.findIndex((s) => s.key === col.key) : -1;
              return (
                <TableHead
                  key={col.key}
                  align={col.align}
                  data-slot="th"
                  aria-sort={active ? (active.direction === 'asc' ? 'ascending' : 'descending') : undefined}
                  style={{ width: widths[col.key] ?? col.width, minWidth: col.minWidth }}
                  className={cn('group/head relative', classNames?.th, col.headerClassName)}
                >
                  {canSort ? (
                    <button type="button" onClick={() => t.toggleSort(col.key)} className={sortButtonBase}>
                      {col.header}
                      {active ? (
                        active.direction === 'asc'
                          ? <ChevronUp className={cn(sortIconBase, 'text-veil-accent')} />
                          : <ChevronDown className={cn(sortIconBase, 'text-veil-accent')} />
                      ) : (
                        <SortNeutral className={cn(sortIconBase, 'opacity-0 group-hover:opacity-60')} />
                      )}
                      {rank > -1 && t.sortState.length > 1 && (
                        <span className={sortRankBase}>{rank + 1}</span>
                      )}
                    </button>
                  ) : (
                    col.header
                  )}

                  {resizableColumns && (
                    <span
                      role="separator"
                      aria-orientation="vertical"
                      aria-label={`Resize column`}
                      onPointerDown={(e) => startResize(col.key, e)}
                      className={resizeHandleBase}
                    />
                  )}
                </TableHead>
              );
            })}
          </TableRow>

          {columnFilters && (
            <TableRow hoverable={false}>
              {expandable && <TableHead className="w-10 !h-auto !py-1.5" />}
              {selectable && <TableHead className="w-10 !h-auto !py-1.5" />}
              {t.visibleColumns.map((col) => (
                <TableHead key={col.key} className="!h-auto !py-1.5">
                  {col.filterable !== false ? (
                    <input
                      value={t.columnFilters[col.key] ?? ''}
                      onChange={(e) => t.setColumnFilter(col.key, e.target.value)}
                      placeholder="Filter…"
                      aria-label={`Filter by ${typeof col.header === 'string' ? col.header : col.key}`}
                      className={filterInputBase}
                    />
                  ) : null}
                </TableHead>
              ))}
            </TableRow>
          )}
        </TableHeader>

        <TableBody className={classNames?.tbody}>
          {loading ? (
            Array.from({ length: loadingRows }, (_, i) => (
              <TableRow key={`skeleton-${i}`} hoverable={false}>
                {Array.from({ length: colSpan }, (_, c) => (
                  <TableCell key={c}>
                    <span className="block h-3 w-full animate-pulse rounded-veil-xs bg-veil-text-primary/[0.08]" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : t.rows.length === 0 ? (
            <TableRow hoverable={false}>
              <TableCell colSpan={colSpan} data-slot="empty" className={cn(emptyBase, classNames?.empty)}>
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            t.rows.map((row, index) => {
              const key = rowKey(row, index);
              const isSelected = t.selection.includes(key);
              const isExpanded = t.expanded.includes(key);
              return (
                <React.Fragment key={key}>
                  <TableRow
                    selected={isSelected}
                    clickable={Boolean(onRowClick)}
                    onClick={onRowClick ? () => onRowClick(row, index) : undefined}
                    className={classNames?.row}
                  >
                    {expandable && (
                      <TableCell className="w-10">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); t.toggleExpanded(key); }}
                          aria-label={isExpanded ? 'Collapse row' : 'Expand row'}
                          aria-expanded={isExpanded}
                          className={expandButtonBase}
                        >
                          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', isExpanded && 'rotate-180')} />
                        </button>
                      </TableCell>
                    )}
                    {selectable && (
                      <TableCell className="w-10">
                        <input
                          type={selectionMode === 'single' ? 'radio' : 'checkbox'}
                          aria-label={`Select row ${index + 1}`}
                          className={checkboxBase}
                          checked={isSelected}
                          onClick={(e) => e.stopPropagation()}
                          onChange={() => t.toggleRow(key, selectionMode === 'single')}
                        />
                      </TableCell>
                    )}
                    {t.visibleColumns.map((col) => (
                      <TableCell
                        key={col.key}
                        align={col.align}
                        data-slot="cell"
                        className={cn(classNames?.cell, col.className)}
                      >
                        {col.cell
                          ? col.cell(row, index)
                          : toText((row as Record<string, unknown>)[col.key])}
                      </TableCell>
                    ))}
                  </TableRow>

                  {expandable && isExpanded && (
                    <TableRow hoverable={false} data-slot="expandedRow">
                      <TableCell colSpan={colSpan} className={cn('bg-veil-surface/40', classNames?.expandedRow)}>
                        {expandedContent?.(row)}
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              );
            })
          )}
        </TableBody>

        {showFooter && (
          <TableFooter className={classNames?.tfoot}>
            <TableRow hoverable={false}>
              {expandable && <TableCell className="w-10" />}
              {selectable && <TableCell className="w-10" />}
              {t.visibleColumns.map((col) => (
                <TableCell key={col.key} align={col.align}>{col.footer}</TableCell>
              ))}
            </TableRow>
          </TableFooter>
        )}
      </Table>

      {paginated && (
        <div data-slot="pagination" className={cn(paginationBarBase, classNames?.pagination)}>
          <div className="flex items-center gap-3">
            <span>
              {t.totalRows === 0
                ? '0 results'
                : `${(t.page - 1) * t.rowsPerPage + 1}–${Math.min(t.page * t.rowsPerPage, t.totalRows)} of ${t.totalRows}`}
            </span>
            {selectable && t.selection.length > 0 && (
              <span className="text-veil-accent">{t.selection.length} selected</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1.5">
              <span className="sr-only">Rows per page</span>
              <select
                value={t.rowsPerPage}
                onChange={(e) => { t.setRowsPerPage(Number(e.target.value)); t.setPage(1); }}
                className="rounded-veil border border-veil-border bg-veil-surface/50 px-1.5 py-1 text-xs text-veil-text-secondary outline-none"
              >
                {sizeOptions.map((n) => <option key={n} value={n}>{n} / page</option>)}
              </select>
            </label>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => t.setPage(Math.max(1, t.page - 1))}
                disabled={t.page <= 1}
                aria-label="Previous page"
                className="rounded-veil border border-veil-border px-2 py-1 transition-colors hover:text-veil-text-primary disabled:pointer-events-none disabled:opacity-40"
              >
                Prev
              </button>
              <span className="px-1.5 tabular-nums">{t.page} / {t.pageCount}</span>
              <button
                type="button"
                onClick={() => t.setPage(Math.min(t.pageCount, t.page + 1))}
                disabled={t.page >= t.pageCount}
                aria-label="Next page"
                className="rounded-veil border border-veil-border px-2 py-1 transition-colors hover:text-veil-text-primary disabled:pointer-events-none disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
