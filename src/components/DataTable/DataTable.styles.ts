import { cn } from '../../utils/cn';

export const wrapperBase = 'w-full overflow-auto rounded-veil-lg border border-veil-border';

export const tableBase = 'w-full caption-bottom text-sm';

export const headerBase = 'border-b border-veil-border-subtle bg-veil-surface/50';

export const headerCellBase =
  'h-10 px-4 text-left align-middle font-medium text-veil-text-muted uppercase tracking-wider text-xs';

export const rowBase = 'border-b border-veil-border-subtle transition-colors hover:bg-veil-text-primary/[0.02]';

export const cellBase = 'px-4 py-3 align-middle text-veil-text-secondary';

export const footerBase = 'border-t border-veil-border-subtle bg-veil-surface/50 font-medium';

export const sortIconBase = 'ml-1 inline-block h-3 w-3 text-veil-text-muted';

export function dataTableWrapperStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function dataTableStyles(className?: string): string {
  return cn(tableBase, className);
}

export function dataTableHeaderStyles(className?: string): string {
  return cn(headerBase, className);
}

export function dataTableHeaderCellStyles(className?: string): string {
  return cn(headerCellBase, className);
}

export function dataTableRowStyles(className?: string): string {
  return cn(rowBase, className);
}

export function dataTableCellStyles(className?: string): string {
  return cn(cellBase, className);
}

export function dataTableFooterStyles(className?: string): string {
  return cn(footerBase, className);
}

export function dataTableSortIconStyles(className?: string): string {
  return cn(sortIconBase, className);
}
