'use client';

import * as React from 'react';

export type SortDirection = 'asc' | 'desc';
export interface SortState {
  key: string;
  direction: SortDirection;
}

export interface DataTableColumn<T> {
  key: string;
  header: React.ReactNode;
  /** Rendered cell content. Defaults to the raw `accessor` value. */
  cell?: (row: T, index: number) => React.ReactNode;
  /**
   * Comparable/searchable value for this column. Required for sorting and
   * filtering when `cell` renders markup rather than plain text.
   */
  accessor?: (row: T) => string | number | boolean | null | undefined;
  sortable?: boolean;
  filterable?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
  minWidth?: number;
  /** Start hidden; can be re-enabled from the column-visibility menu. */
  defaultHidden?: boolean;
  /** Exclude from the column-visibility menu (always shown). */
  alwaysVisible?: boolean;
  footer?: React.ReactNode;
  className?: string;
  headerClassName?: string;
}

interface Options<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  rowKey: (row: T, index: number) => string;

  multiSort: boolean;
  sort?: SortState[];
  defaultSort?: SortState[];
  onSortChange?: (sort: SortState[]) => void;

  globalFilter?: string;
  defaultGlobalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;

  paginated: boolean;
  pageSize?: number;
  defaultPageSize: number;
  page?: number;
  defaultPage: number;
  onPageChange?: (page: number) => void;

  selectedKeys?: string[];
  defaultSelectedKeys: string[];
  onSelectionChange?: (keys: string[]) => void;

  expandedKeys?: string[];
  defaultExpandedKeys: string[];
  onExpandedChange?: (keys: string[]) => void;
}

/** Reads a column's comparable value, falling back to the raw property. */
function valueOf<T>(row: T, column: DataTableColumn<T>) {
  if (column.accessor) return column.accessor(row);
  const v = (row as Record<string, unknown>)[column.key];
  return v as string | number | boolean | null | undefined;
}

/**
 * Renders a comparable/searchable value as text. Objects deliberately produce
 * an empty string rather than "[object Object]" — a column holding one needs an
 * explicit `accessor` (for sorting/filtering) or `cell` (for display).
 */
export function toText(value: unknown): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
    return String(value);
  }
  if (value instanceof Date) return value.toISOString();
  return '';
}

function compare(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b);
  return toText(a).localeCompare(toText(b), undefined, { numeric: true, sensitivity: 'base' });
}

/** Small controlled/uncontrolled helper. */
function useControllable<V>(
  controlled: V | undefined,
  defaultValue: V,
  onChange?: (v: V) => void
) {
  const isControlled = controlled !== undefined;
  const [internal, setInternal] = React.useState<V>(defaultValue);
  const value = isControlled ? controlled : internal;
  const setValue = React.useCallback(
    (next: V) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
    },
    [isControlled, onChange]
  );
  return [value, setValue] as const;
}

export function useDataTable<T>(opts: Options<T>) {
  const {
    data, columns, rowKey, multiSort,
    sort, defaultSort, onSortChange,
    globalFilter, defaultGlobalFilter, onGlobalFilterChange,
    paginated, pageSize, defaultPageSize, page, defaultPage, onPageChange,
    selectedKeys, defaultSelectedKeys, onSelectionChange,
    expandedKeys, defaultExpandedKeys, onExpandedChange,
  } = opts;

  const [sortState, setSortState] = useControllable<SortState[]>(sort, defaultSort ?? [], onSortChange);
  const [search, setSearch] = useControllable<string>(globalFilter, defaultGlobalFilter ?? '', onGlobalFilterChange);
  const [columnFilters, setColumnFilters] = React.useState<Record<string, string>>({});
  const [currentPage, setCurrentPage] = useControllable<number>(page, defaultPage, onPageChange);
  const [rowsPerPage, setRowsPerPage] = useControllable<number>(pageSize, defaultPageSize, undefined);
  const [selection, setSelection] = useControllable<string[]>(selectedKeys, defaultSelectedKeys, onSelectionChange);
  const [expanded, setExpanded] = useControllable<string[]>(expandedKeys, defaultExpandedKeys, onExpandedChange);

  const [hidden, setHidden] = React.useState<string[]>(() =>
    columns.filter((c) => c.defaultHidden).map((c) => c.key)
  );

  const visibleColumns = React.useMemo(
    () => columns.filter((c) => !hidden.includes(c.key)),
    [columns, hidden]
  );

  /* ── filter ── */
  const filtered = React.useMemo(() => {
    let rows = data;

    const q = search.trim().toLowerCase();
    if (q) {
      rows = rows.filter((row) =>
        columns.some((col) => toText(valueOf(row, col)).toLowerCase().includes(q))
      );
    }

    for (const [key, raw] of Object.entries(columnFilters)) {
      const needle = raw.trim().toLowerCase();
      if (!needle) continue;
      const col = columns.find((c) => c.key === key);
      if (!col) continue;
      rows = rows.filter((row) => toText(valueOf(row, col)).toLowerCase().includes(needle));
    }
    return rows;
  }, [data, columns, search, columnFilters]);

  /* ── sort ── */
  const sorted = React.useMemo(() => {
    if (sortState.length === 0) return filtered;
    const withIndex = filtered.map((row, i) => ({ row, i }));
    withIndex.sort((a, b) => {
      for (const s of sortState) {
        const col = columns.find((c) => c.key === s.key);
        if (!col) continue;
        const r = compare(valueOf(a.row, col), valueOf(b.row, col));
        if (r !== 0) return s.direction === 'asc' ? r : -r;
      }
      return a.i - b.i; // stable
    });
    return withIndex.map((x) => x.row);
  }, [filtered, sortState, columns]);

  /* ── paginate ── */
  const pageCount = Math.max(1, Math.ceil(sorted.length / rowsPerPage));
  const safePage = Math.min(currentPage, pageCount);
  const paginatedRows = React.useMemo(() => {
    if (!paginated) return sorted;
    const start = (safePage - 1) * rowsPerPage;
    return sorted.slice(start, start + rowsPerPage);
  }, [sorted, paginated, safePage, rowsPerPage]);

  /* ── actions ── */
  const toggleSort = React.useCallback(
    (key: string) => {
      const existing = sortState.find((s) => s.key === key);
      const next: SortState[] = multiSort ? sortState.filter((s) => s.key !== key) : [];
      if (!existing) next.push({ key, direction: 'asc' });
      else if (existing.direction === 'asc') next.push({ key, direction: 'desc' });
      // a third click clears this column
      setSortState(next);
      setCurrentPage(1);
    },
    [sortState, multiSort, setSortState, setCurrentPage]
  );

  const sortFor = React.useCallback(
    (key: string) => sortState.find((s) => s.key === key),
    [sortState]
  );

  const setColumnFilter = React.useCallback((key: string, value: string) => {
    setColumnFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }, [setCurrentPage]);

  const pageKeys = React.useMemo(
    () => paginatedRows.map((row, i) => rowKey(row, i)),
    [paginatedRows, rowKey]
  );

  const allOnPageSelected = pageKeys.length > 0 && pageKeys.every((k) => selection.includes(k));
  const someOnPageSelected = pageKeys.some((k) => selection.includes(k)) && !allOnPageSelected;

  const toggleRow = React.useCallback(
    (key: string, single: boolean) => {
      if (single) {
        setSelection(selection.includes(key) ? [] : [key]);
        return;
      }
      setSelection(
        selection.includes(key) ? selection.filter((k) => k !== key) : [...selection, key]
      );
    },
    [selection, setSelection]
  );

  const toggleAllOnPage = React.useCallback(() => {
    setSelection(
      allOnPageSelected
        ? selection.filter((k) => !pageKeys.includes(k))
        : [...new Set([...selection, ...pageKeys])]
    );
  }, [allOnPageSelected, selection, pageKeys, setSelection]);

  const toggleExpanded = React.useCallback(
    (key: string) => {
      setExpanded(expanded.includes(key) ? expanded.filter((k) => k !== key) : [...expanded, key]);
    },
    [expanded, setExpanded]
  );

  const toggleColumn = React.useCallback((key: string) => {
    setHidden((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }, []);

  return {
    rows: paginatedRows,
    totalRows: sorted.length,
    visibleColumns,
    hiddenKeys: hidden,
    toggleColumn,

    sortState, toggleSort, sortFor,
    search, setSearch,
    columnFilters, setColumnFilter,

    page: safePage, pageCount, setPage: setCurrentPage,
    rowsPerPage, setRowsPerPage,

    selection, toggleRow, toggleAllOnPage, allOnPageSelected, someOnPageSelected,
    expanded, toggleExpanded,
  };
}
